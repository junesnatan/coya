import { useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CartDrawer } from '../components/CartDrawer';
import { CheckoutModal } from '../components/CheckoutModal';
import { CurrencySelector } from '../components/CurrencySelector';
import { CartProvider, useCart } from '../context/CartContext';
import { CurrencyProvider } from '../context/CurrencyContext';

function StorefrontShellHarness({ submitFetch }: { submitFetch?: typeof fetch }) {
  const { openDrawer } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div>
      <CurrencySelector />
      <button onClick={openDrawer}>Ouvrir le panier</button>
      <CartDrawer
        onProceedToCheckout={() => {
          setCheckoutOpen(true);
        }}
      />
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        fetchImpl={submitFetch}
      />
    </div>
  );
}

function renderStorefront(submitFetch?: typeof fetch) {
  const user = userEvent.setup({ delay: null });
  const view = render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <CurrencyProvider
        initialTimeZone="Africa/Porto-Novo"
        fetchImpl={vi.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch}
      >
        <CartProvider>
          <StorefrontShellHarness submitFetch={submitFetch} />
        </CartProvider>
      </CurrencyProvider>
    </MemoryRouter>,
  );
  return { user, ...view };
}

describe('CartDrawer, CurrencySelector, and CheckoutModal interactions', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    sessionStorage.setItem('coya_currency_geo', 'XOF');
    localStorage.setItem('coya_cart', JSON.stringify([{ id: 'creme', quantity: 1 }]));
    vi.restoreAllMocks();
  });

  it('adjusts quantities, reflects free shipping, and updates currency immediately', async () => {
    const { user } = renderStorefront();
    await user.click(screen.getByText('Ouvrir le panier'));

    expect(screen.getByText('Crème COYA')).toBeInTheDocument();
    expect(screen.getByText('250 gr')).toBeInTheDocument();
    expect(screen.getByText(/Gratuite/i)).toBeInTheDocument();
    expect(screen.getByTestId('drawer-total')).toHaveTextContent(/19[\s\u00a0\u202f]500 FCFA/);

    await user.click(screen.getByLabelText('Augmenter la quantité de Crème COYA'));
    expect(screen.getByTestId('drawer-total')).toHaveTextContent(/39[\s\u00a0\u202f]000 FCFA/);

    const selector = screen.getByLabelText('Devise');
    await user.selectOptions(selector, 'EUR');
    expect(screen.getByTestId('drawer-total')).toHaveTextContent('59,80 €');

    await user.click(screen.getByLabelText('Retirer Crème COYA du panier'));
    expect(screen.getByText(/Votre panier est vide/i)).toBeInTheDocument();
  });

  it('blocks email submission without legal consent and submits once with confirmation receipt', async () => {
    let resolveFetch!: (val: unknown) => void;
    const pendingPromise = new Promise((resolve) => {
      resolveFetch = resolve;
    });
    const fetchMock = vi.fn().mockReturnValueOnce(pendingPromise);

    const { user } = renderStorefront(fetchMock as unknown as typeof fetch);
    await user.click(screen.getByText('Ouvrir le panier'));
    await user.click(screen.getByText('Finaliser la commande'));

    await user.type(screen.getByLabelText(/Nom complet/i), 'Koffi Dossou');
    await user.type(screen.getByLabelText(/Téléphone/i), '+229 01 97 11 22 33');
    await user.type(screen.getByLabelText(/Adresse e-mail/i), 'koffi@example.com');
    await user.type(screen.getByLabelText(/Ville, quartier/i), 'Fidjrossè, Cotonou');

    await user.click(screen.getByRole('button', { name: /Confirmer ma commande/i }));
    expect(screen.getByText(/Veuillez accepter la politique de confidentialité/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();

    await user.click(screen.getByRole('checkbox'));
    const submitBtn = screen.getByRole('button', { name: /Confirmer ma commande/i });
    await user.click(submitBtn);

    expect(submitBtn).toBeDisabled();
    await user.click(submitBtn);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    resolveFetch({ ok: true, json: async () => ({ success: true }) });

    await waitFor(() => {
      expect(screen.getByText(/Commande enregistrée/i)).toBeInTheDocument();
    });
    expect(screen.getByText(/paiement.*livraison/i)).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('coya_cart') || '[]')).toEqual([]);
  });

  it('opens WhatsApp without requiring email and preserves cart until user confirms send', async () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const { user } = renderStorefront();

    await user.click(screen.getByText('Ouvrir le panier'));
    await user.click(screen.getByText('Finaliser la commande'));

    await user.type(screen.getByLabelText(/Nom complet/i), 'Sèna Akpo');
    await user.type(screen.getByLabelText(/Téléphone/i), '+229 01 96 44 55 66');
    await user.type(screen.getByLabelText(/Ville, quartier/i), 'Cadjèhoun, Cotonou');
    await user.click(screen.getByRole('checkbox'));

    await user.click(screen.getByRole('button', { name: /Commander via WhatsApp/i }));

    expect(openSpy).toHaveBeenCalledWith(
      expect.stringContaining('https://wa.me/2290157158596?text='),
      '_blank',
      'noopener,noreferrer',
    );
    expect(JSON.parse(localStorage.getItem('coya_cart') || '[]')).toEqual([
      { id: 'creme', quantity: 1 },
    ]);

    await user.click(screen.getByRole('button', { name: /J['’]ai envoyé sur WhatsApp/i }));
    expect(JSON.parse(localStorage.getItem('coya_cart') || '[]')).toEqual([]);
  });
});

import { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CartDrawer } from '../components/CartDrawer';
import { CheckoutModal } from '../components/CheckoutModal';
import { CurrencySelector } from '../components/CurrencySelector';
import { CartProvider, useCart } from '../context/CartContext';
import { CurrencyProvider } from '../context/CurrencyContext';

function StorefrontShellHarness({ submitFetch }: { submitFetch?: typeof fetch }) {
  const { openDrawer, addItem } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div>
      <CurrencySelector />
      <button onClick={openDrawer}>Ouvrir le panier</button>
      <button onClick={() => addItem('lait', 1)}>Ajouter Lait</button>
      <CartDrawer onProceedToCheckout={() => setCheckoutOpen(true)} />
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

function fillCheckoutAddress(fields: { name: string; phone: string; email?: string; address: string }) {
  fireEvent.change(screen.getByLabelText(/Nom complet/i), { target: { value: fields.name } });
  fireEvent.change(screen.getByLabelText(/Téléphone/i), { target: { value: fields.phone } });
  if (fields.email !== undefined) {
    fireEvent.change(screen.getByLabelText(/Adresse e-mail/i), { target: { value: fields.email } });
  }
  fireEvent.change(screen.getByLabelText(/Ville, quartier/i), { target: { value: fields.address } });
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

  it('blocks email submission without legal consent, submits once, and resets form on Escape after confirmation', async () => {
    let resolveFetch!: (val: unknown) => void;
    const pendingPromise = new Promise((resolve) => {
      resolveFetch = resolve;
    });
    const fetchMock = vi.fn().mockReturnValueOnce(pendingPromise);

    const { user } = renderStorefront(fetchMock as unknown as typeof fetch);
    await user.click(screen.getByText('Ouvrir le panier'));
    await user.click(screen.getByText('Finaliser la commande'));

    fillCheckoutAddress({
      name: 'Koffi Dossou',
      phone: '+229 01 97 11 22 33',
      email: 'koffi@example.com',
      address: 'Fidjrossè, Cotonou',
    });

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

    // Dismiss receipt via Escape, add a new item, reopen checkout: must show fresh form, not stale receipt
    fireEvent.keyDown(window, { key: 'Escape' });
    await user.click(screen.getByText('Ajouter Lait'));
    await user.click(screen.getByText('Ouvrir le panier'));
    await user.click(screen.getByText('Finaliser la commande'));

    expect(screen.queryByText(/Commande enregistrée/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Confirmer ma commande/i })).toBeInTheDocument();
  });

  it('opens WhatsApp with clickable fallback link, preserves cart until confirmed, and resets phase if dismissed', async () => {
    // Simulate popup blocker returning null
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const { user } = renderStorefront();

    await user.click(screen.getByText('Ouvrir le panier'));
    await user.click(screen.getByText('Finaliser la commande'));

    fillCheckoutAddress({
      name: 'Sèna Akpo',
      phone: '+229 01 96 44 55 66',
      address: 'Cadjèhoun, Cotonou',
    });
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

    const fallbackLink = screen.getByRole('link', { name: /Ouvrir WhatsApp/i });
    expect(fallbackLink).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/2290157158596?text='),
    );
    expect(screen.getByText(/fenêtre bloquée/i)).toBeInTheDocument();

    // Close modal via X without confirming send, edit cart, reopen -> must show form (not stale whatsapp-pending)
    await user.click(screen.getByLabelText('Fermer la fenêtre de commande'));
    await user.click(screen.getByText('Ajouter Lait'));
    await user.click(screen.getByText('Ouvrir le panier'));
    await user.click(screen.getByText('Finaliser la commande'));
    expect(screen.queryByRole('link', { name: /Ouvrir WhatsApp/i })).not.toBeInTheDocument();

    // Now re-trigger WhatsApp and explicitly confirm sending -> clears cart
    await user.click(screen.getByRole('button', { name: /Commander via WhatsApp/i }));
    await user.click(screen.getByRole('button', { name: /J['’]ai envoyé sur WhatsApp/i }));
    expect(JSON.parse(localStorage.getItem('coya_cart') || '[]')).toEqual([]);
  });
});

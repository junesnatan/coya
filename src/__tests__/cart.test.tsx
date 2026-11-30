import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CartProvider, useCart } from '../context/CartContext';
import {
  buildOrderSummaryText,
  buildWhatsAppOrderUrl,
  generateOrderRef,
  submitEmailOrder,
  validateCheckoutForm,
  type CheckoutFormData,
} from '../utils/checkout';

function CartHarness() {
  const {
    totalCount,
    detailedItems,
    isDrawerOpen,
    addItem,
    addRitualBundle,
    updateQuantity,
    removeItem,
    clearCart,
    getTotal,
    openDrawer,
    closeDrawer,
  } = useCart();

  return (
    <div>
      <span data-testid="count">{totalCount}</span>
      <span data-testid="total-xof">{getTotal('XOF')}</span>
      <span data-testid="total-eur">{getTotal('EUR').toFixed(2)}</span>
      <span data-testid="drawer">{String(isDrawerOpen)}</span>
      <span data-testid="items">
        {detailedItems.map((i) => `${i.product.id}:${i.quantity}`).join(',')}
      </span>
      <button onClick={() => addItem('creme', 2)}>Add 2 Creme</button>
      <button onClick={() => addRitualBundle()}>Add Ritual</button>
      <button onClick={() => updateQuantity('creme', 0)}>Zero Creme</button>
      <button onClick={() => removeItem('lait')}>Remove Lait</button>
      <button onClick={() => clearCart()}>Clear</button>
      <button onClick={() => openDrawer()}>Open Drawer</button>
      <button onClick={() => closeDrawer()}>Close Drawer</button>
    </div>
  );
}

describe('CartContext state and persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('sanitizes malformed JSON and invalid product ids from localStorage', () => {
    localStorage.setItem('coya_cart', '{broken-json');
    const { unmount } = render(
      <CartProvider>
        <CartHarness />
      </CartProvider>,
    );
    expect(screen.getByTestId('count')).toHaveTextContent('0');
    unmount();

    localStorage.setItem(
      'coya_cart',
      JSON.stringify([
        { id: 'unknown', quantity: 3 },
        { id: 'creme', quantity: 0 },
        { id: 'lait', quantity: 2 },
      ]),
    );
    render(
      <CartProvider>
        <CartHarness />
      </CartProvider>,
    );
    expect(screen.getByTestId('count')).toHaveTextContent('2');
    expect(screen.getByTestId('items')).toHaveTextContent('lait:2');
  });

  it('adds items, calculates totals per currency, updates quantities, and persists changes', async () => {
    render(
      <CartProvider>
        <CartHarness />
      </CartProvider>,
    );

    await userEvent.click(screen.getByText('Add 2 Creme'));
    expect(screen.getByTestId('count')).toHaveTextContent('2');
    expect(screen.getByTestId('total-xof')).toHaveTextContent('39000');
    expect(screen.getByTestId('total-eur')).toHaveTextContent('59.80');
    expect(JSON.parse(localStorage.getItem('coya_cart') || '[]')).toEqual([
      { id: 'creme', quantity: 2 },
    ]);

    await userEvent.click(screen.getByText('Add Ritual'));
    expect(screen.getByTestId('count')).toHaveTextContent('5');
    expect(screen.getByTestId('total-xof')).toHaveTextContent('88000');

    await userEvent.click(screen.getByText('Zero Creme'));
    expect(screen.getByTestId('items')).toHaveTextContent('lait:1,lotion:1');

    await userEvent.click(screen.getByText('Remove Lait'));
    expect(screen.getByTestId('items')).toHaveTextContent('lotion:1');

    await userEvent.click(screen.getByText('Clear'));
    expect(screen.getByTestId('count')).toHaveTextContent('0');
    expect(JSON.parse(localStorage.getItem('coya_cart') || '[]')).toEqual([]);
  });
});

describe('checkout utilities', () => {
  const baseForm: CheckoutFormData = {
    name: 'Amina Mensah',
    phone: '+229 01 97 00 11 22',
    email: 'amina@example.com',
    zone: 'Cotonou & environs (Bénin)',
    cityAddress: 'Haie Vive, rue 412, Cotonou',
    consent: true,
  };

  it('validates email only in email mode while always requiring delivery info and legal consent', () => {
    expect(validateCheckoutForm(baseForm, 'email')).toEqual({});

    const noEmail = { ...baseForm, email: '' };
    expect(validateCheckoutForm(noEmail, 'email').email).toBeTruthy();
    expect(validateCheckoutForm(noEmail, 'whatsapp')).toEqual({});

    const noConsent = { ...baseForm, consent: false };
    expect(validateCheckoutForm(noConsent, 'whatsapp').consent).toBeTruthy();
  });

  it('formats order summary with free West Africa shipping and payment on delivery', () => {
    const ref = generateOrderRef(new Date('2026-11-27T10:00:00Z'));
    expect(ref).toMatch(/^COYA-\d{6}-[A-Z0-9]{4}$/);

    const text = buildOrderSummaryText({
      orderRef: ref,
      form: baseForm,
      items: [{ name: 'Crème COYA', volume: '250 gr', quantity: 1, lineTotalFormatted: '19 500 FCFA' }],
      totalFormatted: '19 500 FCFA',
      currency: 'XOF',
    });

    expect(text).toContain(ref);
    expect(text).toContain('Crème COYA (250 gr) × 1');
    expect(text).toContain('Livraison : Gratuite (Bénin & Afrique de l’Ouest)');
    expect(text).toContain('Paiement : À la livraison');
    expect(text).toContain('19 500 FCFA');

    const waUrl = buildWhatsAppOrderUrl(text);
    expect(waUrl.startsWith('https://wa.me/2290157158596?text=')).toBe(true);
    expect(decodeURIComponent(waUrl.split('text=')[1])).toContain('Amina Mensah');
  });

  it('posts order email to codingmailer endpoint and surfaces errors when non-ok', async () => {
    const okFetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    });

    await submitEmailOrder({ message: 'Test order' }, okFetch as unknown as typeof fetch);
    expect(okFetch).toHaveBeenCalledWith(
      'https://codingmailer.onrender.com/send-email',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'junesmotivation@gmail.com',
          subject: 'Nouvelle Commande - COYA',
          message: 'Test order',
        }),
      }),
    );

    const errFetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: 'Service indisponible' }),
    });

    await expect(
      submitEmailOrder({ message: 'Test order' }, errFetch as unknown as typeof fetch),
    ).rejects.toThrow('Service indisponible');
  });

  it('aborts email submission cleanly when endpoint hangs past timeout and suggests WhatsApp', async () => {
    const hangingFetch = vi.fn(
      (_url: string, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('The operation was aborted.', 'AbortError'));
          });
        }),
    );

    await expect(
      submitEmailOrder({ message: 'Test timeout' }, hangingFetch as unknown as typeof fetch, 25),
    ).rejects.toThrow(/délai.*WhatsApp/i);
  });
});

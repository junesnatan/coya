import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppContent } from '../App';

function renderAtRoute(initialPath: string) {
  const user = userEvent.setup({ delay: null });
  const view = render(
    <MemoryRouter
      initialEntries={[initialPath]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AppContent
        fetchImpl={vi.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch}
        initialTimeZone="Africa/Porto-Novo"
      />
    </MemoryRouter>,
  );
  return { user, ...view };
}

describe('Routing, catalog accuracy, legacy redirects, and legal pages', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    sessionStorage.setItem('coya_currency_geo', 'XOF');
    window.scrollTo = vi.fn();
    vi.restoreAllMocks();
  });

  it('renders homepage with 2-slide hero, accurate packaging weights, and zero billboard or legacy weight errors', () => {
    const { container } = renderAtRoute('/');

    expect(screen.getByText('1 / 2')).toBeInTheDocument();
    expect(screen.getAllByText(/La nature sur votre peau/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Crème COYA/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Lait COYA/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Lotion COYA/i).length).toBeGreaterThan(0);

    expect(container.innerHTML).not.toContain('billboard');
    expect(container.textContent).not.toMatch(/Pureté botanique|Le Rituel quotidien|Maison COYA/);
    expect(container.textContent).toContain('250 gr');
    expect(container.textContent).toContain('350 gr');
    expect(container.textContent).toContain('100 ml');
    expect(container.textContent).not.toMatch(/\b(50ml|200ml|150ml)\b/i);
  });

  it('supports product accordions and direct Commander maintenant checkout flow', async () => {
    const { user } = renderAtRoute('/produit/lotion');

    await user.click(screen.getByRole('button', { name: /Ingrédients naturels/i }));
    expect(screen.getByText(/Huile essentielle de lavande/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Commander maintenant/i }));
    expect(screen.getByRole('dialog', { name: /Finaliser votre commande COYA/i })).toBeInTheDocument();
  });

  it('redirects legacy .html URLs to modern product routes cleanly', () => {
    const { unmount } = renderAtRoute('/creme.html');
    expect(
      screen.getByRole('heading', { name: /Crème nourrissante à l'huile de coco/i }),
    ).toBeInTheDocument();
    unmount();

    const second = renderAtRoute('/lait.html');
    expect(
      screen.getByRole('heading', { name: /Lait nourrissant à l'huile de coco/i }),
    ).toBeInTheDocument();
    second.unmount();

    renderAtRoute('/lotion.html');
    expect(
      screen.getByRole('heading', { name: /Lotion nourrissante à l'huile de coco/i }),
    ).toBeInTheDocument();
  });

  it('keeps Lait 350 gr free of 250 gr imagery and shows closed front jar first on Creme', async () => {
    const laitView = renderAtRoute('/produit/lait');
    const mainLaitSection = screen.getByRole('main');
    expect(mainLaitSection.textContent).toContain('350 gr');
    expect(mainLaitSection.innerHTML).not.toContain('creme-label-back');
    expect(mainLaitSection.innerHTML).not.toContain('lait-detail');
    expect(screen.queryByLabelText(/Voir l'angle 3/i)).not.toBeInTheDocument();
    expect(mainLaitSection.textContent).not.toContain('250 gr — Lait');

    await laitView.user.click(screen.getByLabelText(/Voir l'angle 2/i));
    expect(screen.getByAltText(/Lait COYA 350 gr/i)).toBeInTheDocument();
    laitView.unmount();

    const cremeView = renderAtRoute('/produit/creme');
    expect(screen.getByAltText(/Crème nourrissante COYA 250 gr vu de face/i)).toBeInTheDocument();
    await cremeView.user.click(screen.getByLabelText(/Voir l'angle 2/i));
    expect(screen.getByAltText(/Crème COYA ouvert avec son couvercle cuivré/i)).toBeInTheDocument();
    expect(screen.getByRole('main').innerHTML).not.toContain('creme-label-back');
    cremeView.unmount();

    renderAtRoute('/produit/lotion');
    expect(screen.getByRole('main').innerHTML).not.toContain('lotion-label');
  });

  it('navigates across Mentions légales, Confidentialité, and Livraison & Retours from footer links', async () => {
    const { user } = renderAtRoute('/');
    const footer = screen.getByRole('contentinfo');

    await user.click(within(footer).getByRole('link', { name: 'Mentions légales' }));
    expect(screen.getByRole('heading', { name: 'Mentions légales' })).toBeInTheDocument();
    expect(screen.getByRole('main').textContent).toContain('COYA Beauty Co.');
    expect(screen.getByRole('main').textContent).toContain('+229 01 57 15 85 96');

    await user.click(within(footer).getByRole('link', { name: 'Politique de confidentialité' }));
    expect(
      screen.getByRole('heading', { name: 'Politique de confidentialité' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('main').textContent).toMatch(/localStorage/i);

    await user.click(within(footer).getByRole('link', { name: 'Livraison & Retours' }));
    expect(screen.getByRole('heading', { name: /Livraison & Retours/i })).toBeInTheDocument();
    expect(screen.getByRole('main').textContent).toMatch(/entièrement gratuite/i);
    expect(screen.getByRole('main').textContent).toMatch(/paiement.*livraison/i);
    expect(screen.getByRole('main').textContent).toMatch(/7 jours/i);
  });
});

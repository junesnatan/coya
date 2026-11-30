import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/coya/logo.png';
import { useCart } from '../context/CartContext';
import { CurrencySelector } from './CurrencySelector';

const NAV_LINKS = [
  { label: 'Collection', to: '/#collection' },
  { label: 'Formules', to: '/#formules' },
  { label: 'Le Rituel', to: '/#rituel' },
  { label: 'Engagements', to: '/#engagements' },
];

const ANNOUNCEMENT_TEXT =
  'Livraison offerte partout au Bénin & en Afrique de l’Ouest • Paiement à la livraison • Soins naturels certifiés bio à l’huile de coco pure • ';

export function Navbar() {
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40">
      <div className="overflow-hidden bg-coya-forest py-2 text-[11px] font-medium tracking-wide text-coya-ivory">
        <div className="animate-marquee whitespace-nowrap will-change-transform">
          <span className="inline-block pr-8">{ANNOUNCEMENT_TEXT}{ANNOUNCEMENT_TEXT}</span>
          <span className="inline-block pr-8" aria-hidden="true">
            {ANNOUNCEMENT_TEXT}{ANNOUNCEMENT_TEXT}
          </span>
        </div>
      </div>

      <div className="border-b border-coya-hairline bg-coya-ivory/95 backdrop-blur-md">
        <div className="mx-auto grid h-[68px] max-w-7xl grid-cols-3 items-center px-4 sm:px-8">
          {/* Left: navigation on desktop, menu toggle on mobile */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center rounded-full border border-coya-hairline p-2 text-coya-espresso lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm font-medium text-coya-espresso/85 transition hover:text-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta rounded-sm py-1 whitespace-nowrap"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: brand mark */}
          <div className="flex justify-center">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
            >
              <img src={logoImg} alt="COYA — La nature sur votre peau" className="h-7 sm:h-8 w-auto" />
            </Link>
          </div>

          {/* Right: currency & cart */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <div className="hidden sm:block">
              <CurrencySelector variant="navbar" id="navbar-currency" />
            </div>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Ouvrir le panier (${totalCount} article${totalCount > 1 ? 's' : ''})`}
              className="relative inline-flex items-center gap-2 rounded-full border border-coya-hairline bg-white px-3 sm:px-3.5 py-2 text-xs font-medium text-coya-espresso transition hover:border-coya-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
            >
              <ShoppingBag className="h-4 w-4 text-coya-terracotta" strokeWidth={1.6} aria-hidden="true" />
              <span className="hidden sm:inline">Panier</span>
              <span
                data-testid="navbar-cart-count"
                className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-coya-espresso px-1.5 text-[11px] font-semibold text-white"
              >
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-coya-hairline bg-coya-ivory px-5 py-5 lg:hidden shadow-lg">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-coya-espresso hover:text-coya-terracotta"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between border-t border-coya-hairline pt-4">
            <span className="text-xs text-coya-muted">Devise affichée</span>
            <CurrencySelector variant="navbar" id="mobile-currency" />
          </div>
        </div>
      )}
    </header>
  );
}

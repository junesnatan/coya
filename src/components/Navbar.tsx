import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/coya/logo.png';
import { useCart } from '../context/CartContext';
import { CurrencySelector } from './CurrencySelector';

const NAV_LINKS = [
  { label: 'Collection', to: '/#collection' },
  { label: 'Le Rituel', to: '/#rituel' },
  { label: 'Engagements', to: '/#engagements' },
];

export function Navbar() {
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-coya-hairline bg-coya-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta rounded-sm"
        >
          <img src={logoImg} alt="COYA — La nature sur votre peau" className="h-9 w-auto" />
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-coya-espresso/85 transition hover:text-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta rounded-sm py-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:block">
            <CurrencySelector variant="navbar" id="navbar-currency" />
          </div>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Ouvrir le panier (${totalCount} article${totalCount > 1 ? 's' : ''})`}
            className="relative inline-flex items-center gap-2 rounded-full border border-coya-hairline bg-white px-3.5 py-2 text-xs font-medium text-coya-espresso transition hover:border-coya-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
          >
            <ShoppingBag className="h-4 w-4 text-coya-terracotta" strokeWidth={1.6} aria-hidden="true" />
            <span className="hidden sm:inline">Panier</span>
            <span
              data-testid="navbar-cart-count"
              className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-coya-terracotta px-1.5 text-[11px] font-semibold text-white"
            >
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-full border border-coya-hairline p-2 text-coya-espresso md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-coya-hairline bg-coya-ivory px-5 py-5 md:hidden">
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
          <div className="mt-4 pt-4 border-t border-coya-hairline flex items-center justify-between">
            <span className="text-xs text-coya-muted">Devise affichée</span>
            <CurrencySelector variant="navbar" id="mobile-currency" />
          </div>
        </div>
      )}
    </header>
  );
}

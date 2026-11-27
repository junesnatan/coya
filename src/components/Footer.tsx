import { Link } from 'react-router-dom';
import logoImg from '../assets/coya/logo.png';
import { BRAND_CONTACT } from '../data/legal';
import { PRODUCTS } from '../data/products';
import { CurrencySelector } from './CurrencySelector';

export function Footer() {
  return (
    <footer className="border-t border-coya-hairline bg-coya-stone/55 text-coya-espresso">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <img src={logoImg} alt="COYA" className="h-9 w-auto" />
            <p className="font-script text-2xl text-coya-terracotta leading-none">
              {BRAND_CONTACT.tagline}
            </p>
            <p className="text-sm text-coya-muted leading-relaxed">
              {BRAND_CONTACT.companyName}
              <br />
              {BRAND_CONTACT.address}
            </p>
            <p className="text-sm">
              <a
                href={`tel:+${BRAND_CONTACT.whatsappNumber}`}
                className="font-medium text-coya-espresso hover:text-coya-terracotta transition"
              >
                {BRAND_CONTACT.phoneDisplay}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold mb-3">La Collection</h3>
            <ul className="space-y-2 text-sm text-coya-muted">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link to={product.route} className="hover:text-coya-terracotta transition">
                    {product.name} — {product.volume}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold mb-3">Informations légales</h3>
            <ul className="space-y-2 text-sm text-coya-muted">
              <li>
                <Link to="/mentions-legales" className="hover:text-coya-terracotta transition">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/confidentialite" className="hover:text-coya-terracotta transition">
                  Politique de confidentialité
                </Link>
              </li>
              <li>
                <Link to="/livraison-retours" className="hover:text-coya-terracotta transition">
                  Livraison &amp; Retours
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-lg font-semibold">Devise &amp; Livraison</h3>
            <CurrencySelector variant="footer" id="footer-currency" />
            <p className="text-xs leading-relaxed text-coya-muted">
              Livraison offerte partout au Bénin et en Afrique de l’Ouest. Paiement à la livraison.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-coya-hairline pt-6 text-xs text-coya-muted sm:flex-row sm:items-center">
          <p>&copy; 2026 {BRAND_CONTACT.companyName} Tous droits réservés.</p>
          <p>{BRAND_CONTACT.website}</p>
        </div>
      </div>
    </footer>
  );
}

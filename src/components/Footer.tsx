import { Link } from 'react-router-dom';
import logoImg from '../assets/coya/logo.png';
import { BRAND_CONTACT } from '../data/legal';
import { PRODUCTS } from '../data/products';
import { CurrencySelector } from './CurrencySelector';

export function Footer() {
  return (
    <footer className="bg-coya-espresso text-coya-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Wellina wide left brand column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center rounded-xl bg-coya-ivory px-3.5 py-2">
              <img src={logoImg} alt="COYA" className="h-7 w-auto" />
            </div>

            <p className="font-script text-3xl text-coya-cream-pill leading-none pt-1">
              {BRAND_CONTACT.tagline}
            </p>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Soins naturels certifiés bio et sans parabènes à l’huile de coco pure, formulés à Cotonou et livrés gratuitement au Bénin et en Afrique de l’Ouest.
            </p>

            <div className="pt-2">
              <CurrencySelector variant="footer" id="footer-currency" />
            </div>
          </div>

          {/* 3 Wellina navigation columns */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-display text-2xl font-normal text-white mb-4">
                La Collection
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {PRODUCTS.map((product) => (
                  <li key={product.id}>
                    <Link to={product.route} className="hover:text-coya-cream-pill transition">
                      {product.name} ({product.volume})
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-2xl font-normal text-white mb-4">
                Service Client
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <Link to="/livraison-retours" className="hover:text-coya-cream-pill transition">
                    Livraison &amp; Retours
                  </Link>
                </li>
                <li>
                  <Link to="/mentions-legales" className="hover:text-coya-cream-pill transition">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link to="/confidentialite" className="hover:text-coya-cream-pill transition">
                    Politique de confidentialité
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-2xl font-normal text-white mb-4">
                Informations
              </h3>
              <div className="space-y-2.5 text-sm text-white/75">
                <p>{BRAND_CONTACT.address}</p>
                <p>
                  <a
                    href={`tel:+${BRAND_CONTACT.whatsappNumber}`}
                    className="text-white hover:text-coya-cream-pill transition"
                  >
                    {BRAND_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="text-xs text-white/60">{BRAND_CONTACT.orderEmail}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; 2026 {BRAND_CONTACT.companyName} Tous droits réservés.</p>
          <p>{BRAND_CONTACT.website}</p>
        </div>
      </div>
    </footer>
  );
}

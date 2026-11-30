import { Link } from 'react-router-dom';
import logoImg from '../assets/coya/logo.png';
import { BRAND_CONTACT } from '../data/legal';
import { PRODUCTS } from '../data/products';
import { CurrencySelector } from './CurrencySelector';

export function Footer() {
  return (
    <footer className="bg-coya-espresso text-coya-ivory">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Wellina wide left brand column */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-4">
            <div className="inline-flex items-center rounded-full bg-coya-ivory px-4 py-2 shadow-sm">
              <img src={logoImg} alt="COYA" className="h-6 sm:h-7 w-auto" />
            </div>

            <p className="font-script text-3xl text-coya-cream-pill leading-none pt-1">
              {BRAND_CONTACT.tagline}
            </p>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Soins naturels certifiés bio et sans parabènes à l’huile de coco pure, formulés à Cotonou et livrés gratuitement au Bénin et en Afrique de l’Ouest.
            </p>

            <div className="pt-1">
              <CurrencySelector variant="footer" id="footer-currency" />
            </div>
          </div>

          {/* 3 Wellina navigation columns: clean 2-col layout on mobile, 3-col on desktop */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-3 lg:border-t-0 lg:pt-0">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-normal text-white mb-3.5 sm:mb-4">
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
              <h3 className="font-display text-xl sm:text-2xl font-normal text-white mb-3.5 sm:mb-4">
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

            <div className="col-span-2 border-t border-white/10 pt-6 sm:col-span-1 sm:border-t-0 sm:pt-0">
              <h3 className="font-display text-xl sm:text-2xl font-normal text-white mb-3 sm:mb-4">
                Informations
              </h3>
              <div className="space-y-2.5 text-sm text-white/75">
                <p>{BRAND_CONTACT.address}</p>
                <p className="pt-0.5">
                  <a
                    href={`tel:+${BRAND_CONTACT.whatsappNumber}`}
                    className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/15 hover:text-coya-cream-pill transition sm:border-0 sm:bg-transparent sm:p-0 sm:text-sm sm:hover:bg-transparent"
                  >
                    {BRAND_CONTACT.phoneDisplay}
                  </a>
                </p>
                <p className="text-xs text-white/60 break-all">{BRAND_CONTACT.orderEmail}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-center text-xs text-white/60 sm:mt-14 sm:flex-row sm:pt-7 sm:text-left">
          <p>&copy; 2026 {BRAND_CONTACT.companyName} Tous droits réservés.</p>
          <p>{BRAND_CONTACT.website}</p>
        </div>
      </div>
    </footer>
  );
}

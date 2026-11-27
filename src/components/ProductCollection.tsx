import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { PRODUCTS } from '../data/products';

export function ProductCollection() {
  const { formatAmount } = useCurrency();
  const { addItem, openDrawer } = useCart();

  return (
    <section id="collection" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="mb-12 max-w-2xl space-y-2">
        <p className="font-script text-3xl sm:text-4xl text-coya-terracotta leading-none">
          La Collection
        </p>
        <h2 className="font-display text-3xl font-medium text-coya-espresso sm:text-5xl">
          Trois soins essentiels à l’huile de coco pure
        </h2>
        <p className="text-sm sm:text-base text-coya-muted leading-relaxed pt-1">
          Chaque formule associe huile de coco vierge, beurre de karité et extrait d’aloe vera dans un conditionnement pensé pour respecter votre peau et la planète.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-12">
        {PRODUCTS.map((product) => (
          <article key={product.id} className="group flex flex-col">
            <Link
              to={product.route}
              className="relative mb-5 block aspect-[4/4.2] overflow-hidden rounded-2xl border border-coya-hairline bg-coya-stone/75 p-7 transition-colors group-hover:border-coya-copper"
            >
              <span className="relative z-20 inline-block rounded-full border border-coya-hairline bg-white/95 px-3 py-1 text-xs font-medium text-coya-emerald">
                {product.volume}
              </span>

              <img
                src={product.gallery[0].src}
                alt={product.gallery[0].alt}
                className="absolute inset-0 m-auto h-[78%] w-[78%] object-contain transition-opacity duration-500 group-hover:opacity-0"
              />

              <img
                src={product.hoverImage}
                alt={`${product.name} — vue détaillée`}
                className={`absolute inset-0 h-full w-full transition-opacity duration-500 opacity-0 group-hover:opacity-100 ${
                  product.id === 'lait' ? 'object-contain p-5' : 'object-cover'
                }`}
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between space-y-4">
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold text-coya-espresso">
                    <Link to={product.route} className="hover:text-coya-terracotta transition">
                      {product.name}
                    </Link>
                  </h3>
                  <span className="text-base font-semibold text-coya-espresso whitespace-nowrap">
                    {formatAmount(product.prices)}
                  </span>
                </div>

                <p className="mt-1 text-sm text-coya-muted">{product.subtitle}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-coya-muted/90">
                  {product.ingredients.join(' · ')}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    addItem(product.id, 1);
                    openDrawer();
                  }}
                  className="flex-1 rounded-full bg-coya-terracotta px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition hover:bg-coya-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                >
                  Ajouter au panier
                </button>
                <Link
                  to={product.route}
                  className="rounded-full border border-coya-hairline bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-coya-espresso transition hover:border-coya-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                >
                  Découvrir
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

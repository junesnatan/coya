import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { PRODUCTS, type ProductId } from '../data/products';

type FilterTab = 'all' | 'hydratation' | 'eclat';

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'Tous les soins' },
  { id: 'hydratation', label: 'Hydratation & Douceur' },
  { id: 'eclat', label: 'Éclat & Apaisement' },
];

const PRODUCT_META: Record<
  ProductId,
  { category: string; badge: string; badgeTone: 'terracotta' | 'emerald'; filter: FilterTab[] }
> = {
  creme: {
    category: 'Soin Visage & Corps',
    badge: 'Best-seller · 250 gr',
    badgeTone: 'terracotta',
    filter: ['all', 'hydratation'],
  },
  lait: {
    category: 'Soin Quotidien',
    badge: '350 gr',
    badgeTone: 'emerald',
    filter: ['all', 'hydratation'],
  },
  lotion: {
    category: 'Élixir Botanique',
    badge: '100 ml',
    badgeTone: 'emerald',
    filter: ['all', 'eclat'],
  },
};

export function ProductCollection() {
  const { formatAmount } = useCurrency();
  const { addItem, openDrawer } = useCart();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const visibleProducts = PRODUCTS.filter((p) => PRODUCT_META[p.id].filter.includes(activeFilter));

  return (
    <section id="collection" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="font-display text-4xl font-normal text-coya-espresso sm:text-5xl">
          Trouvez votre soin
        </h2>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer les soins">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta ${
                activeFilter === tab.id
                  ? 'bg-coya-espresso text-white'
                  : 'border border-coya-hairline bg-white text-coya-muted hover:border-coya-copper hover:text-coya-espresso'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
        {visibleProducts.map((product) => {
          const meta = PRODUCT_META[product.id];
          return (
            <article
              key={product.id}
              className="group flex flex-col justify-between rounded-2xl border border-coya-hairline/85 bg-coya-stone p-5 transition-colors hover:border-coya-copper"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-medium text-white ${
                      meta.badgeTone === 'terracotta' ? 'bg-coya-terracotta' : 'bg-coya-emerald'
                    }`}
                  >
                    {meta.badge}
                  </span>
                  <span className="text-[11px] font-medium text-coya-emerald">
                    Livraison offerte
                  </span>
                </div>

                <Link
                  to={product.route}
                  className="relative mb-5 block aspect-square overflow-hidden rounded-xl bg-coya-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                >
                  <img
                    src={product.gallery[0].src}
                    alt={product.gallery[0].alt}
                    className="h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-0 group-focus-within:opacity-0"
                  />
                  <img
                    src={product.hoverImage}
                    alt={`${product.name} — vue détaillée`}
                    className={`absolute inset-0 h-full w-full transition-opacity duration-500 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 ${
                      product.id === 'lait' ? 'object-contain p-4 bg-white' : 'object-cover'
                    }`}
                  />
                </Link>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-coya-muted">{meta.category}</p>
                    <h3 className="mt-0.5 text-base font-medium text-coya-espresso">
                      <Link to={product.route} className="hover:text-coya-terracotta transition">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="mt-0.5 text-sm font-normal text-coya-espresso">
                      {formatAmount(product.prices)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addItem(product.id, 1);
                      openDrawer();
                    }}
                    aria-label={`Ajouter ${product.name} au panier`}
                    title={`Ajouter ${product.name} au panier`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coya-espresso text-white transition hover:bg-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta focus-visible:ring-offset-2"
                  >
                    <ShoppingBag className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-coya-hairline/80 pt-3 text-xs">
                  <span className="truncate pr-2 text-coya-muted">
                    {product.volume} &bull; Certifié bio
                  </span>
                  <Link
                    to={product.route}
                    className="shrink-0 font-medium text-coya-terracotta hover:underline"
                  >
                    Voir la fiche
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

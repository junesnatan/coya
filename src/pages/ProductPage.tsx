import { useEffect, useState } from 'react';
import {
  ChevronDown,
  Leaf,
  MapPin,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { BRAND_CONTACT } from '../data/legal';
import { PRODUCTS, getProductById } from '../data/products';

interface ProductPageProps {
  onOpenCheckout?: () => void;
}

export function ProductPage({ onOpenCheckout }: ProductPageProps) {
  const { productId } = useParams<{ productId: string }>();
  const product = getProductById(productId);
  const { formatAmount } = useCurrency();
  const { addItem, openDrawer } = useCart();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'details' | 'ingredients' | 'usage' | null>(
    'details',
  );

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    setOpenAccordion('details');
  }, [productId]);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const currentImage = product.gallery[activeImageIdx] ?? product.gallery[0];
  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id);

  const toggleSection = (key: 'details' | 'ingredients' | 'usage') => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-14">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Wellina vertical thumbnail rail + main gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row sm:items-start gap-4">
          <div className="flex sm:flex-col gap-2.5 overflow-x-auto sm:overflow-visible sm:w-20 shrink-0 pb-1 sm:pb-0">
            {product.gallery.map((item, idx) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                aria-label={`Voir l'angle ${idx + 1} : ${item.alt}`}
                className={`h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border p-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta ${
                  idx === activeImageIdx
                    ? 'border-coya-espresso bg-white ring-1 ring-coya-espresso'
                    : 'border-coya-hairline bg-coya-stone hover:border-coya-copper'
                }`}
              >
                <img
                  src={item.src}
                  alt=""
                  className="h-full w-full rounded-lg object-cover"
                />
              </button>
            ))}
          </div>

          <div className="flex-1 w-full sm:self-start overflow-hidden rounded-2xl border border-coya-hairline/80 bg-[#F4F1EA] aspect-square flex items-center justify-center">
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        {/* Right: Wellina sticky buy box */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-coya-muted">
            <Link to="/" className="hover:text-coya-terracotta transition">
              Accueil
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/#collection" className="hover:text-coya-terracotta transition">
              Collection
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-coya-espresso">{product.name}</span>
          </nav>

          <div className="space-y-2">
            <h1 className="font-display text-4xl font-normal leading-[1.08] text-coya-espresso sm:text-5xl">
              {product.fullTitle}
            </h1>
            <p className="pt-1 text-xl font-medium text-coya-espresso">
              {formatAmount(product.prices)}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-coya-muted">{product.shortDescription}</p>

          <div className="space-y-2">
            <p className="text-xs font-medium text-coya-muted">
              Contenance : <strong className="text-coya-espresso">{product.volume}</strong> &bull;{' '}
              <span className="text-coya-emerald">{product.certificationNote}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-block rounded-full bg-coya-espresso px-4 py-1.5 text-xs font-medium text-white">
                {product.volume}
              </span>
              {otherProducts.map((other) => (
                <Link
                  key={other.id}
                  to={other.route}
                  className="inline-block rounded-full border border-coya-hairline bg-white px-4 py-1.5 text-xs font-medium text-coya-muted transition hover:border-coya-copper hover:text-coya-espresso"
                >
                  {other.name} ({other.volume})
                </Link>
              ))}
            </div>
          </div>

          {/* Wellina dual buy row */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center rounded-full bg-coya-stone px-1 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuer la quantité"
                  className="rounded-full p-2.5 text-coya-espresso hover:text-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[32px] text-center text-sm font-semibold text-coya-espresso">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Augmenter la quantité"
                  className="rounded-full p-2.5 text-coya-espresso hover:text-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addItem(product.id, quantity);
                  openDrawer();
                }}
                className="flex-1 rounded-full bg-coya-stone px-6 py-3.5 text-sm font-medium text-coya-espresso transition hover:bg-coya-stone-warm focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
              >
                Ajouter au panier
              </button>
            </div>

            {onOpenCheckout && (
              <button
                type="button"
                onClick={() => {
                  addItem(product.id, quantity);
                  onOpenCheckout();
                }}
                className="w-full rounded-full bg-coya-terracotta px-8 py-3.5 text-sm font-medium text-white transition hover:bg-coya-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta focus-visible:ring-offset-2"
              >
                Commander maintenant
              </button>
            )}
          </div>

          {/* 3-icon horizontal strip matching Wellina */}
          <div className="grid grid-cols-3 gap-3 border-y border-coya-hairline py-4 text-center text-[11px] font-medium text-coya-espresso">
            <div className="space-y-1.5">
              <Package className="mx-auto h-5 w-5 text-coya-emerald" strokeWidth={1.5} aria-hidden="true" />
              <p>Livraison gratuite</p>
            </div>
            <div className="space-y-1.5">
              <RotateCcw className="mx-auto h-5 w-5 text-coya-emerald" strokeWidth={1.5} aria-hidden="true" />
              <p>Retour 7 jours</p>
            </div>
            <div className="space-y-1.5">
              <ShieldCheck className="mx-auto h-5 w-5 text-coya-emerald" strokeWidth={1.5} aria-hidden="true" />
              <p>Paiement à la livraison</p>
            </div>
          </div>

          {/* Atelier origin card matching Wellina Pickup box */}
          <div className="flex items-start gap-3 rounded-xl border border-coya-hairline bg-white px-4 py-3.5">
            <MapPin className="mt-0.5 h-4 w-4 text-coya-terracotta shrink-0" aria-hidden="true" />
            <div className="text-xs leading-relaxed">
              <p className="font-medium text-coya-espresso">
                Atelier {BRAND_CONTACT.companyName} &mdash; Cotonou
              </p>
              <p className="text-coya-muted">
                {BRAND_CONTACT.address} &bull; Expédition offerte 24–48h
              </p>
            </div>
          </div>

          {/* Wellina collapsible accordions */}
          <div className="divide-y divide-coya-hairline border-y border-coya-hairline">
            <div>
              <button
                type="button"
                onClick={() => toggleSection('details')}
                aria-expanded={openAccordion === 'details'}
                className="flex w-full items-center justify-between py-4 text-left text-base font-medium text-coya-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
              >
                <span>Détails &amp; engagements</span>
                <ChevronDown
                  className={`h-4 w-4 text-coya-muted transition-transform ${
                    openAccordion === 'details' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'details' && (
                <div className="pb-4 space-y-2 text-sm text-coya-muted">
                  <p className="text-coya-espresso font-medium">{product.tagline}</p>
                  <ul className="list-disc pl-5 space-y-1">
                    {product.ecoNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleSection('ingredients')}
                aria-expanded={openAccordion === 'ingredients'}
                className="flex w-full items-center justify-between py-4 text-left text-base font-medium text-coya-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
              >
                <span>Ingrédients naturels</span>
                <ChevronDown
                  className={`h-4 w-4 text-coya-muted transition-transform ${
                    openAccordion === 'ingredients' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'ingredients' && (
                <ul className="pb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-coya-muted">
                  {product.ingredients.map((ing) => (
                    <li key={ing} className="flex items-center gap-2">
                      <Leaf className="h-3.5 w-3.5 text-coya-emerald shrink-0" aria-hidden="true" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => toggleSection('usage')}
                aria-expanded={openAccordion === 'usage'}
                className="flex w-full items-center justify-between py-4 text-left text-base font-medium text-coya-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
              >
                <span>Conseils d’utilisation</span>
                <ChevronDown
                  className={`h-4 w-4 text-coya-muted transition-transform ${
                    openAccordion === 'usage' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'usage' && (
                <p className="pb-4 text-sm leading-relaxed text-coya-muted">{product.usage}</p>
              )}
            </div>
          </div>

          {/* Complete The Look / Compléter le rituel */}
          <div className="space-y-3 pt-2">
            <h2 className="font-display text-2xl font-normal text-coya-espresso">
              Compléter le rituel
            </h2>
            <div className="space-y-2.5">
              {otherProducts.map((other) => (
                <div
                  key={other.id}
                  className="flex items-center justify-between gap-4 rounded-xl border border-coya-hairline/80 bg-coya-stone p-3"
                >
                  <Link to={other.route} className="flex items-center gap-3.5 min-w-0">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white p-1">
                      <img
                        src={other.gallery[0].src}
                        alt={other.name}
                        className="h-full w-full rounded object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-coya-espresso truncate">
                        {other.name} <span className="text-xs text-coya-muted">({other.volume})</span>
                      </p>
                      <p className="text-xs text-coya-muted">{formatAmount(other.prices)}</p>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      addItem(other.id, 1);
                      openDrawer();
                    }}
                    aria-label={`Ajouter ${other.name} au panier`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coya-espresso text-white transition hover:bg-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

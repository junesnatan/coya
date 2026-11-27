import { useEffect, useState } from 'react';
import { Check, Leaf, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { PRODUCTS, getProductById } from '../data/products';

export function ProductPage() {
  const { productId } = useParams<{ productId: string }>();
  const product = getProductById(productId);
  const { formatAmount } = useCurrency();
  const { addItem, openDrawer } = useCart();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
  }, [productId]);

  if (!product) {
    return <Navigate to="/" replace />;
  }

  const currentImage = product.gallery[activeImageIdx] ?? product.gallery[0];
  const otherProducts = PRODUCTS.filter((p) => p.id !== product.id);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
      <nav aria-label="Fil d'Ariane" className="mb-8 flex items-center gap-2 text-xs text-coya-muted">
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

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Multi-angle gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-coya-hairline bg-coya-stone/75 p-6">
            <img
              src={currentImage.src}
              alt={currentImage.alt}
              className="max-h-full max-w-full object-contain rounded-xl"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {product.gallery.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                aria-label={`Voir l'angle ${idx + 1} : ${item.alt}`}
                className={`h-20 w-20 overflow-hidden rounded-xl border p-1.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta ${
                  idx === activeImageIdx
                    ? 'border-coya-emerald bg-white ring-1 ring-coya-emerald'
                    : 'border-coya-hairline bg-coya-stone/50 hover:border-coya-copper'
                }`}
              >
                <img
                  src={item.src}
                  alt=""
                  className="h-full w-full object-contain rounded-md"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product details & buy controls */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2 border-b border-coya-hairline pb-6">
            <p className="font-script text-3xl text-coya-terracotta leading-none">
              La nature sur votre peau
            </p>
            <h1 className="font-display text-4xl font-medium text-coya-espresso sm:text-5xl">
              {product.fullTitle}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium">
              <span className="rounded-full bg-coya-emerald/10 px-3 py-1 text-coya-emerald">
                {product.volume}
              </span>
              <span className="text-coya-muted">{product.certificationNote}</span>
            </div>
            <p className="pt-3 font-display text-3xl font-semibold text-coya-espresso">
              {formatAmount(product.prices)}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-base font-medium text-coya-espresso">{product.tagline}</p>
            <p className="text-sm leading-relaxed text-coya-muted">{product.shortDescription}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <div className="inline-flex items-center rounded-full border border-coya-hairline bg-white px-1 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuer la quantité"
                className="p-2.5 text-coya-espresso hover:text-coya-terracotta focus:outline-none"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[34px] text-center text-sm font-semibold text-coya-espresso">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Augmenter la quantité"
                className="p-2.5 text-coya-espresso hover:text-coya-terracotta focus:outline-none"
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
              className="flex-1 rounded-full bg-coya-terracotta px-8 py-3.5 text-sm font-medium text-white transition hover:bg-coya-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta focus-visible:ring-offset-2"
            >
              Ajouter au panier
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 rounded-xl border border-coya-hairline bg-coya-stone/50 p-4 text-xs text-coya-muted sm:grid-cols-2">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-coya-emerald shrink-0" aria-hidden="true" />
              <span>Livraison gratuite au Bénin &amp; Afrique de l’Ouest</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-coya-emerald shrink-0" aria-hidden="true" />
              <span>Paiement à la livraison</span>
            </div>
          </div>

          <div className="space-y-6 border-t border-coya-hairline pt-6">
            <div>
              <h2 className="font-display text-2xl font-medium text-coya-espresso mb-2.5">
                Ingrédients naturels
              </h2>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-coya-muted">
                {product.ingredients.map((ing) => (
                  <li key={ing} className="flex items-center gap-2">
                    <Leaf className="h-3.5 w-3.5 text-coya-emerald shrink-0" aria-hidden="true" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium text-coya-espresso mb-2">
                Conseils d’utilisation
              </h2>
              <p className="text-sm leading-relaxed text-coya-muted">{product.usage}</p>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium text-coya-espresso mb-2.5">
                Engagements éco-responsables
              </h2>
              <ul className="space-y-1.5 text-sm text-coya-muted">
                {product.ecoNotes.map((note) => (
                  <li key={note} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-coya-emerald shrink-0" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      <section className="mt-20 border-t border-coya-hairline pt-14">
        <div className="mb-8 space-y-1">
          <p className="font-script text-3xl text-coya-terracotta leading-none">
            Compléter votre rituel
          </p>
          <h2 className="font-display text-3xl font-medium text-coya-espresso">
            Les autres soins de la maison
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {otherProducts.map((other) => (
            <Link
              key={other.id}
              to={other.route}
              className="group flex items-center gap-6 rounded-2xl border border-coya-hairline bg-coya-stone/50 p-5 transition hover:border-coya-copper"
            >
              <div className="h-28 w-28 shrink-0 rounded-xl bg-coya-ivory p-3 flex items-center justify-center">
                <img
                  src={other.gallery[0].src}
                  alt={other.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <span className="text-xs font-medium text-coya-emerald">{other.volume}</span>
                <h3 className="font-display text-2xl font-semibold text-coya-espresso group-hover:text-coya-terracotta transition">
                  {other.name}
                </h3>
                <p className="text-xs text-coya-muted">{other.subtitle}</p>
                <p className="pt-1 text-sm font-semibold text-coya-espresso">
                  {formatAmount(other.prices)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

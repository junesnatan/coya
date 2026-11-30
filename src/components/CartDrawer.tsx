import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { PRODUCTS } from '../data/products';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

export function CartDrawer({ onProceedToCheckout }: CartDrawerProps) {
  const {
    detailedItems,
    totalCount,
    isDrawerOpen,
    closeDrawer,
    addItem,
    updateQuantity,
    removeItem,
    getTotal,
  } = useCart();
  const { currency, formatAmount, formatValue } = useCurrency();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const totalFormatted = formatValue(getTotal(currency));
  const inCartIds = new Set(detailedItems.map((i) => i.product.id));
  const complementary = PRODUCTS.filter((p) => !inCartIds.has(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-coya-espresso/40 backdrop-blur-[2px]"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Votre panier COYA"
        className="relative z-10 flex h-full w-full max-w-md flex-col rounded-l-2xl border-l border-coya-hairline bg-coya-ivory shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-coya-hairline px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-coya-terracotta" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-display text-3xl font-normal text-coya-espresso">
              Votre panier ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Fermer le panier"
            className="rounded-full p-2 text-coya-muted transition hover:bg-coya-stone hover:text-coya-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Wellina free-shipping emerald progress bar */}
        <div className="border-b border-coya-hairline bg-coya-stone/60 px-6 py-3">
          <div className="flex items-center gap-2 text-xs font-medium text-coya-emerald mb-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Livraison offerte au Bénin &amp; en Afrique de l’Ouest débloquée</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-coya-hairline">
            <div className="h-full w-full rounded-full bg-coya-emerald" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-3xl font-normal text-coya-espresso mb-2">
                Votre panier est vide
              </p>
              <p className="mb-6 max-w-xs text-sm text-coya-muted">
                Découvrez nos trois soins naturels à l’huile de coco pure, livrés gratuitement et payables à la réception.
              </p>
              <Link
                to="/#collection"
                onClick={closeDrawer}
                className="rounded-full bg-coya-espresso px-6 py-2.5 text-sm font-medium text-white transition hover:bg-coya-terracotta"
              >
                Découvrir les soins
              </Link>
            </div>
          ) : (
            <>
              <ul className="space-y-3">
                {detailedItems.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex gap-3.5 rounded-2xl border border-coya-hairline/80 bg-coya-stone p-3.5"
                  >
                    <Link
                      to={product.route}
                      onClick={closeDrawer}
                      className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1"
                    >
                      <img
                        src={product.gallery[0].src}
                        alt={product.name}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to={product.route}
                            onClick={closeDrawer}
                            className="text-sm font-medium text-coya-espresso hover:text-coya-terracotta transition"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs font-medium text-coya-emerald">{product.volume}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Retirer ${product.name} du panier`}
                          className="rounded-md p-1 text-coya-muted transition hover:text-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-coya-hairline bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label={`Diminuer la quantité de ${product.name}`}
                            className="rounded-full px-2.5 py-1 text-coya-espresso hover:text-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-semibold text-coya-espresso">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label={`Augmenter la quantité de ${product.name}`}
                            className="rounded-full px-2.5 py-1 text-coya-espresso hover:text-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-medium text-coya-espresso">
                          {formatAmount({
                            XOF: product.prices.XOF * quantity,
                            EUR: product.prices.EUR * quantity,
                            USD: product.prices.USD * quantity,
                          })}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {complementary.length > 0 && (
                <div className="border-t border-coya-hairline pt-4 space-y-2.5">
                  <p className="text-xs font-medium text-coya-muted">Compléter votre rituel</p>
                  {complementary.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-coya-hairline/80 bg-white p-2.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.gallery[0].src}
                          alt={item.name}
                          className="h-11 w-11 shrink-0 rounded-lg object-cover bg-coya-stone"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-coya-espresso">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-coya-muted">
                            {item.volume} &bull; {formatAmount(item.prices)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addItem(item.id, 1)}
                        aria-label={`Ajouter ${item.name} au panier`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-coya-espresso text-white transition hover:bg-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="space-y-3 border-t border-coya-hairline bg-coya-stone/70 px-6 py-5">
            <div className="flex items-center justify-between text-xs text-coya-muted">
              <span>Livraison (Bénin &amp; Afrique de l’Ouest)</span>
              <span className="font-semibold text-coya-emerald">Gratuite</span>
            </div>
            <div className="flex items-center justify-between text-xs text-coya-muted">
              <span>Règlement</span>
              <span className="font-medium text-coya-espresso">Paiement à la livraison</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-coya-hairline pt-3">
              <span className="text-sm font-medium text-coya-espresso">Total</span>
              <span
                data-testid="drawer-total"
                className="font-display text-3xl font-normal text-coya-espresso"
              >
                {totalFormatted}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onProceedToCheckout();
              }}
              className="flex w-full items-center justify-between rounded-full bg-coya-terracotta pl-6 pr-2 py-2 text-sm font-medium text-white transition hover:bg-coya-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta focus-visible:ring-offset-2"
            >
              <span>Finaliser la commande</span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-coya-espresso">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

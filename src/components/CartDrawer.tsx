import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

interface CartDrawerProps {
  onProceedToCheckout: () => void;
}

export function CartDrawer({ onProceedToCheckout }: CartDrawerProps) {
  const {
    detailedItems,
    totalCount,
    isDrawerOpen,
    closeDrawer,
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

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-coya-espresso/35 backdrop-blur-[2px]"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Votre panier COYA"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-coya-ivory shadow-2xl border-l border-coya-hairline"
      >
        <div className="flex items-center justify-between border-b border-coya-hairline px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-coya-terracotta" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-display text-2xl font-medium text-coya-espresso">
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

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {detailedItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-display text-2xl text-coya-espresso mb-2">
                Votre panier est vide
              </p>
              <p className="text-sm text-coya-muted max-w-xs mb-6">
                Découvrez nos trois soins naturels à l’huile de coco pure, livrés gratuitement au Bénin et en Afrique de l’Ouest.
              </p>
              <Link
                to="/#collection"
                onClick={closeDrawer}
                className="rounded-full bg-coya-terracotta px-6 py-2.5 text-sm font-medium text-white transition hover:bg-coya-terracotta-dark"
              >
                Découvrir les soins
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-coya-hairline">
              {detailedItems.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4 py-5 first:pt-1">
                  <Link
                    to={product.route}
                    onClick={closeDrawer}
                    className="h-20 w-20 shrink-0 rounded-xl bg-coya-stone p-2 flex items-center justify-center"
                  >
                    <img
                      src={product.gallery[0].src}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={product.route}
                          onClick={closeDrawer}
                          className="font-display text-lg font-semibold text-coya-espresso hover:text-coya-terracotta"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-coya-emerald font-medium">{product.volume}</p>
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

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-coya-hairline bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label={`Diminuer la quantité de ${product.name}`}
                          className="px-2.5 py-1 text-coya-espresso hover:text-coya-terracotta focus:outline-none"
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
                          className="px-2.5 py-1 text-coya-espresso hover:text-coya-terracotta focus:outline-none"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-coya-espresso">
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
          )}
        </div>

        {detailedItems.length > 0 && (
          <div className="border-t border-coya-hairline bg-coya-stone/50 px-6 py-5 space-y-3">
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
                className="font-display text-2xl font-semibold text-coya-espresso"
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
              className="w-full rounded-full bg-coya-terracotta px-6 py-3.5 text-sm font-medium text-white transition hover:bg-coya-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta focus-visible:ring-offset-2"
            >
              Finaliser la commande
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

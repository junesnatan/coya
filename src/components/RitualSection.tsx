import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { PRODUCTS, RITUAL_STEPS, getProductById } from '../data/products';

export function RitualSection() {
  const { currency, formatValue } = useCurrency();
  const { addRitualBundle, openDrawer } = useCart();

  const bundleTotal = PRODUCTS.reduce((sum, p) => sum + p.prices[currency], 0);
  const roundedTotal = currency === 'XOF' ? Math.round(bundleTotal) : Math.round(bundleTotal * 100) / 100;

  return (
    <section
      id="rituel"
      className="border-y border-coya-hairline bg-coya-stone/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <p className="font-script text-3xl sm:text-4xl text-coya-terracotta leading-none">
              Le Rituel quotidien
            </p>
            <h2 className="font-display text-3xl font-medium text-coya-espresso sm:text-5xl">
              Trois gestes complémentaires
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              addRitualBundle();
              openDrawer();
            }}
            className="self-start rounded-full bg-coya-espresso px-7 py-3 text-sm font-medium text-coya-ivory transition hover:bg-coya-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta md:self-auto"
          >
            Ajouter le rituel complet ({formatValue(roundedTotal)})
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {RITUAL_STEPS.map((step, index) => {
            const product = getProductById(step.productId);
            if (!product) return null;
            return (
              <div
                key={step.productId}
                className="flex flex-col justify-between border-t border-coya-espresso/20 pt-6"
              >
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-coya-terracotta">
                    0{index + 1} &mdash; {step.stepLabel}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-coya-espresso">
                    {step.actionTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-coya-muted">{step.detail}</p>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 rounded-xl border border-coya-hairline bg-coya-ivory p-2 flex items-center justify-center">
                    <img
                      src={product.gallery[0].src}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <Link
                    to={product.route}
                    className="text-sm font-medium text-coya-espresso underline underline-offset-4 hover:text-coya-terracotta transition"
                  >
                    Voir {product.name} ({product.volume})
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

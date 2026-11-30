import { Droplets, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import ritualLifestyle from '../assets/coya/ritual-lifestyle.webp';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { PRODUCTS, RITUAL_STEPS, getProductById } from '../data/products';

const PROMISES = [
  {
    icon: Leaf,
    title: '100 % Naturel & Bio',
    description: 'Huile de coco vierge, beurre de karité et aloe vera, certifiés bio et sans parabènes.',
  },
  {
    icon: Droplets,
    title: 'Absorption Douce',
    description: 'Des textures riches ou fluides qui nourrissent sans jamais laisser de film gras.',
  },
  {
    icon: Truck,
    title: 'Livraison Gratuite',
    description: 'Expédition offerte partout au Bénin et en Afrique de l’Ouest sans minimum.',
  },
  {
    icon: ShieldCheck,
    title: 'Paiement à la Livraison',
    description: 'Vous réglez en toute confiance uniquement au moment de recevoir votre colis.',
  },
];

export function RitualSection() {
  const { currency, formatValue } = useCurrency();
  const { addRitualBundle, openDrawer } = useCart();

  const bundleTotal = PRODUCTS.reduce((sum, p) => sum + p.prices[currency], 0);
  const roundedTotal =
    currency === 'XOF' ? Math.round(bundleTotal) : Math.round(bundleTotal * 100) / 100;

  return (
    <section id="rituel" className="border-t border-coya-hairline bg-coya-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20">
        {/* Wellina 4-icon strip */}
        <div>
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-4xl font-normal text-coya-espresso sm:text-5xl">
              La promesse COYA au quotidien
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="text-center space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-coya-emerald/10 text-coya-emerald">
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-medium text-coya-espresso">
                    {item.title}
                  </h3>
                  <p className="mx-auto max-w-[24ch] text-xs leading-relaxed text-coya-muted sm:text-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wellina split contrast feature using contextual lifestyle photography */}
        <div className="overflow-hidden rounded-3xl bg-coya-espresso text-coya-ivory grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 min-h-[340px] max-h-[600px] bg-coya-stone">
            <img
              src={ritualLifestyle}
              alt="Rituel de soin quotidien COYA — application de crème à l’huile de coco"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-12 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-4xl font-normal leading-[1.08] text-white sm:text-5xl">
                Trois gestes pour <em className="italic">sublimer votre peau.</em>
              </h2>
              <div className="space-y-4 pt-2">
                {RITUAL_STEPS.map((step, index) => {
                  const product = getProductById(step.productId);
                  if (!product) return null;
                  return (
                    <div
                      key={step.productId}
                      className="flex items-start gap-4 border-t border-white/15 pt-4"
                    >
                      <span className="mt-0.5 text-xs font-medium text-coya-cream-pill">
                        0{index + 1}
                      </span>
                      <div className="space-y-1">
                        <Link
                          to={product.route}
                          className="text-sm font-medium text-white hover:text-coya-cream-pill transition"
                        >
                          {step.actionTitle}
                        </Link>
                        <p className="text-xs leading-relaxed text-white/75">{step.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => {
                  addRitualBundle();
                  openDrawer();
                }}
                className="rounded-full bg-coya-cream-pill px-7 py-3.5 text-sm font-medium text-coya-espresso transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Ajouter le rituel complet ({formatValue(roundedTotal)})
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

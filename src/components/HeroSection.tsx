import { Leaf, ShieldCheck, Truck } from 'lucide-react';
import cremeOpen from '../assets/coya/creme-open.png';
import patternBotanical from '../assets/coya/pattern-botanical.png';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-coya-hairline bg-coya-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-full w-full max-w-2xl opacity-[0.06] select-none"
        style={{
          backgroundImage: `url(${patternBotanical})`,
          backgroundSize: '440px',
          backgroundRepeat: 'repeat',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="hero-reveal lg:col-span-6 space-y-6">
          <p className="font-script text-4xl sm:text-5xl text-coya-terracotta leading-none">
            La nature sur votre peau
          </p>

          <h1 className="font-display text-4xl font-medium leading-[1.06] tracking-[-0.015em] text-coya-espresso sm:text-5xl lg:text-6xl">
            L’essence pure du coco, formulée à Cotonou.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-coya-muted sm:text-lg">
            Trois soins essentiels certifiés bio et sans parabènes pour nourrir, apaiser et illuminer votre peau jour après jour.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#collection"
              className="rounded-full bg-coya-terracotta px-8 py-3.5 text-sm font-medium text-white transition hover:bg-coya-terracotta-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta focus-visible:ring-offset-2"
            >
              Découvrir la collection
            </a>
            <a
              href="#rituel"
              className="rounded-full border border-coya-hairline bg-white px-7 py-3.5 text-sm font-medium text-coya-espresso transition hover:border-coya-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
            >
              Explorer le rituel
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3 border-t border-coya-hairline pt-6 text-xs text-coya-muted sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-coya-emerald shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>Certifié bio &amp; sans parabènes</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-coya-emerald shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>Livraison gratuite en Afrique de l’Ouest</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-coya-emerald shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>Paiement à la livraison</span>
            </div>
          </div>
        </div>

        <div className="hero-reveal-delay lg:col-span-6 flex items-center justify-center">
          <div className="relative flex w-full max-w-lg items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full bg-coya-stone/90"
            />
            <img
              src={cremeOpen}
              alt="Pot ouvert de Crème nourrissante à l’huile de coco COYA 250 gr"
              className="relative z-10 w-full max-w-[440px] object-contain drop-shadow-[0_24px_34px_rgba(43,27,22,0.14)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import cremeStudio from '../assets/coya/creme-studio.webp';
import cremeTexture from '../assets/coya/creme-texture.webp';
import laitStudio from '../assets/coya/lait-studio.webp';
import lotionBox from '../assets/coya/lotion-box.webp';
import lotionRefined from '../assets/coya/lotion-refined.webp';
import storyAtelier from '../assets/coya/story-atelier.webp';

const FORMULATION_CARDS = [
  {
    id: 'creme',
    badge: 'Hydratation intense',
    title: 'Nourrir et réparer les peaux sèches',
    route: '/produit/creme',
    bgImage: cremeTexture,
    thumbImage: cremeStudio,
    thumbAlt: 'Crème COYA 250 gr',
    bgTone: 'bg-[#3B2219]',
    imageClass: 'object-cover',
  },
  {
    id: 'lait',
    badge: 'Douceur quotidienne',
    title: 'Envelopper le corps de légèreté',
    route: '/produit/lait',
    bgImage: storyAtelier,
    thumbImage: laitStudio,
    thumbAlt: 'Lait COYA 350 gr',
    bgTone: 'bg-coya-forest',
    imageClass: 'object-cover',
  },
  {
    id: 'lotion',
    badge: 'Éclat & apaisement',
    title: 'Illuminer et tonifier le teint',
    route: '/produit/lotion',
    bgImage: lotionBox,
    thumbImage: lotionRefined,
    thumbAlt: 'Lotion COYA 100 ml',
    bgTone: 'bg-[#4B281E]',
    imageClass: 'object-cover',
  },
];

export function FormulationsSection() {
  return (
    <section id="formules" className="mx-auto max-w-7xl px-5 pb-20 pt-4 sm:px-8 sm:pb-24">
      <div className="mx-auto mb-12 max-w-2xl text-center space-y-2.5">
        <h2 className="font-display text-4xl font-normal text-coya-espresso sm:text-5xl">
          Des formules <em className="italic">à l’huile de coco pure</em>
        </h2>
        <p className="text-sm leading-relaxed text-coya-muted sm:text-base">
          Huile de coco pressée à froid, beurre de karité, aloe vera et vitamine E : chaque soin cible un besoin précis sans aucun parabène.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {FORMULATION_CARDS.map((card) => (
          <Link
            key={card.id}
            to={card.route}
            className={`group relative flex aspect-[4/4.8] flex-col justify-between overflow-hidden rounded-2xl ${card.bgTone} p-6 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta`}
          >
            <img
              src={card.bgImage}
              alt=""
              className={`absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105 ${card.imageClass}`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/25 to-black/65"
            />

            <div className="relative z-10 space-y-4">
              <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {card.badge}
              </span>
              <h3 className="font-display text-3xl font-normal leading-[1.12] text-white sm:text-4xl max-w-[14ch]">
                {card.title}
              </h3>
              <div>
                <span className="inline-block rounded-full bg-coya-cream-pill px-5 py-2 text-xs font-medium text-coya-espresso transition group-hover:bg-white">
                  Découvrir
                </span>
              </div>
            </div>

            <div className="relative z-10 flex justify-end">
              <div className="h-14 w-14 overflow-hidden rounded-xl bg-coya-stone p-1 shadow-lg">
                <img
                  src={card.thumbImage}
                  alt={card.thumbAlt}
                  className="h-full w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import heroElixir from '../assets/coya/hero-elixir.webp';
import heroMaison from '../assets/coya/hero-maison.webp';

interface HeroSlide {
  id: string;
  titlePrefix: string;
  titleItalic: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'elixir',
    titlePrefix: 'L’éclat naturel',
    titleItalic: 'sur votre peau.',
    subtitle:
      'Des soins purs à l’huile de coco pressée à froid, beurre de karité et aloe vera — certifiés bio, sans parabènes et livrés gratuitement en Afrique de l’Ouest.',
    ctaLabel: 'Découvrir la collection',
    ctaHref: '#collection',
    image: heroElixir,
    imageAlt: 'Peau hydratée et lumineuse sous la lumière dorée des tropiques',
  },
  {
    id: 'maison',
    titlePrefix: 'Hydrate, nourrit,',
    titleItalic: 'sublime.',
    subtitle:
      'Formulés à Cotonou à partir d’actifs bruts issus de filières responsables pour révéler la beauté naturelle de chaque peau.',
    ctaLabel: 'Explorer le rituel',
    ctaHref: '#rituel',
    image: heroMaison,
    imageAlt: 'Noix de coco fraîche, beurre de karité pur, aloe vera et camomille sur pierre naturelle',
  },
];

export function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const slide = SLIDES[activeIdx];

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % SLIDES.length);

  return (
    <section className="relative overflow-hidden bg-coya-espresso text-white">
      <div className="absolute inset-0">
        <img
          src={slide.image}
          alt={slide.imageAlt}
          className="h-full w-full object-cover object-center transition-opacity duration-700"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-coya-espresso/60 via-coya-espresso/45 to-coya-espresso/75"
        />
      </div>

      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[600px]">
        <div className="my-auto mx-auto max-w-3xl text-center space-y-5 hero-reveal">
          <p className="font-script text-4xl sm:text-5xl text-coya-cream-pill leading-none">
            La nature sur votre peau
          </p>

          <h1 className="font-display text-5xl font-normal leading-[1.03] tracking-[-0.01em] text-white sm:text-6xl lg:text-[74px]">
            {slide.titlePrefix} <em className="italic">{slide.titleItalic}</em>
          </h1>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            {slide.subtitle}
          </p>

          <div className="pt-2">
            <a
              href={slide.ctaHref}
              className="inline-flex items-center gap-3 rounded-full bg-coya-cream-pill pl-6 pr-2 py-2 text-sm font-medium text-coya-espresso transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>{slide.ctaLabel}</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-coya-espresso text-white">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* 2-slide pager matching Wellina */}
        <div className="mt-10 flex items-center justify-center gap-5 text-xs font-medium text-white/90">
          <span>
            {activeIdx + 1} / {SLIDES.length}
          </span>
          <div className="h-[1px] w-24 bg-white/35 overflow-hidden">
            <div
              className="h-full bg-coya-cream-pill transition-all duration-300"
              style={{ width: `${((activeIdx + 1) / SLIDES.length) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Diapositive précédente"
              className="rounded-full p-1.5 text-white/85 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Diapositive suivante"
              className="rounded-full p-1.5 text-white/85 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

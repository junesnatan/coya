import { Check } from 'lucide-react';
import storyAtelier from '../assets/coya/story-atelier.webp';
import { BRAND_CONTACT } from '../data/legal';

const COMMITMENTS = [
  {
    title: 'Emballage entièrement recyclable',
    description: 'Chaque pot, flacon et étui est conçu pour être recyclé après utilisation.',
  },
  {
    title: 'Matériaux éco-responsables',
    description:
      'Un conditionnement pensé dans le respect de la nature et de la conservation des actifs.',
  },
  {
    title: 'Pratiques agricoles responsables',
    description:
      'Nous privilégions des ingrédients bruts issus de filières durables : noix de coco, karité et aloe vera.',
  },
  {
    title: 'Réduction de l’empreinte carbone',
    description:
      'Une attention constante portée à la maîtrise de notre impact à chaque étape de production.',
  },
];

export function BrandStorySection() {
  return (
    <section
      id="engagements"
      className="border-t border-coya-hairline bg-coya-stone/55 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-6 space-y-6">
          <h2 className="font-display text-4xl font-normal text-coya-espresso sm:text-5xl">
            Née à Cotonou, engagée <em className="italic">pour la planète.</em>
          </h2>

          <p className="text-sm leading-relaxed text-coya-muted sm:text-base">
            Chez {BRAND_CONTACT.brandName}, nous croyons à une beauté naturelle exigeante et transparente. Formulés sans parabènes et certifiés bio, nos soins célèbrent la richesse de la noix de coco pure.
          </p>

          <ul className="space-y-4 border-t border-coya-hairline pt-6">
            {COMMITMENTS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coya-emerald/15 text-coya-emerald">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-medium text-coya-espresso">{item.title}</h3>
                  <p className="text-sm text-coya-muted leading-relaxed">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-xl border border-coya-hairline bg-white px-5 py-4 text-xs leading-relaxed text-coya-muted">
            <strong className="text-coya-espresso">{BRAND_CONTACT.companyName}</strong> &mdash;{' '}
            {BRAND_CONTACT.address} &bull;{' '}
            <span className="whitespace-nowrap">
              Tél / WhatsApp : {BRAND_CONTACT.phoneDisplay}
            </span>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-coya-hairline bg-white">
            <img
              src={storyAtelier}
              alt="Atelier de formulation COYA — huile de coco, beurre de karité, aloe vera et lavande"
              className="w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

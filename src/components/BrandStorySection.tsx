import { Check } from 'lucide-react';
import campaignBanner from '../assets/coya/campaign-banner.jpg';
import campaignBillboard from '../assets/coya/campaign-billboard.jpg';
import { BRAND_CONTACT } from '../data/legal';

const COMMITMENTS = [
  {
    title: 'Emballage entièrement recyclable',
    description:
      'Chaque pot, flacon et étui est conçu pour être recyclé après utilisation.',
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
    <section id="engagements" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="font-script text-3xl sm:text-4xl text-coya-terracotta leading-none">
              Maison COYA
            </p>
            <h2 className="font-display text-3xl font-medium text-coya-espresso sm:text-5xl">
              Née à Cotonou, engagée pour la planète
            </h2>
          </div>

          <p className="text-base leading-relaxed text-coya-muted">
            Chez {BRAND_CONTACT.brandName}, nous croyons à une beauté naturelle exigeante et transparente. Formulés sans parabènes et certifiés bio, nos soins célèbrent la richesse de la noix de coco pure.
          </p>

          <ul className="space-y-4 border-t border-coya-hairline pt-6">
            {COMMITMENTS.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-coya-emerald/10 text-coya-emerald">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-coya-espresso">{item.title}</h3>
                  <p className="text-sm text-coya-muted leading-relaxed">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="rounded-xl border border-coya-hairline bg-coya-stone/50 px-5 py-4 text-xs leading-relaxed text-coya-muted">
            <strong className="text-coya-espresso">{BRAND_CONTACT.companyName}</strong> &mdash;{' '}
            {BRAND_CONTACT.address} &bull; Tél / WhatsApp : {BRAND_CONTACT.phoneDisplay}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <div className="overflow-hidden rounded-2xl border border-coya-hairline bg-coya-stone">
            <img
              src={campaignBanner}
              alt="Campagne COYA — La nature sur votre peau : Hydrate, Nourrit, Sublime"
              className="w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-coya-hairline bg-coya-stone">
            <img
              src={campaignBillboard}
              alt="Affichage de la marque COYA avec la gamme complète Crème, Lait et Lotion"
              className="w-full max-h-72 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

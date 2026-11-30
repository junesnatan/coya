import { Link, useLocation } from 'react-router-dom';
import { BRAND_CONTACT, type LegalSectionBlock } from '../data/legal';

interface LegalDocumentLayoutProps {
  scriptLabel: string;
  title: string;
  intro: string;
  sections: LegalSectionBlock[];
}

const LEGAL_TABS = [
  { label: 'Mentions légales', to: '/mentions-legales' },
  { label: 'Confidentialité', to: '/confidentialite' },
  { label: 'Livraison & Retours', to: '/livraison-retours' },
];

export function LegalDocumentLayout({
  scriptLabel,
  title,
  intro,
  sections,
}: LegalDocumentLayoutProps) {
  const { pathname } = useLocation();

  return (
    <main className="pb-20">
      <header className="border-b border-coya-hairline bg-coya-stone py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-5">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-xs text-coya-muted">
            <Link to="/" className="hover:text-coya-terracotta transition">
              Accueil
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-coya-espresso">{title}</span>
          </nav>

          <div className="space-y-2">
            <p className="font-script text-3xl sm:text-4xl text-coya-terracotta leading-none">
              {scriptLabel}
            </p>
            <h1 className="font-display text-4xl font-normal text-coya-espresso sm:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl pt-1 text-sm leading-relaxed text-coya-muted sm:text-base">
              {intro}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {LEGAL_TABS.map((tab) => {
              const active = pathname === tab.to;
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-coya-espresso text-white'
                      : 'border border-coya-hairline bg-white text-coya-muted hover:border-coya-copper hover:text-coya-espresso'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 sm:px-8 pt-6">
        <div className="divide-y divide-coya-hairline">
          {sections.map((section, idx) => (
            <section
              key={section.title}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4 space-y-1">
                <span className="text-xs font-medium text-coya-terracotta">0{idx + 1}</span>
                <h2 className="font-display text-2xl sm:text-3xl font-normal text-coya-espresso">
                  {section.title}
                </h2>
              </div>
              <div className="md:col-span-8 space-y-3">
                {section.paragraphs.map((text, pIdx) => (
                  <p key={pIdx} className="text-sm leading-relaxed text-coya-muted sm:text-base">
                    {text}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-coya-hairline bg-coya-stone p-6 sm:flex-row sm:items-center">
          <div className="text-xs leading-relaxed text-coya-muted">
            <strong className="text-coya-espresso">{BRAND_CONTACT.companyName}</strong> &mdash;{' '}
            {BRAND_CONTACT.address} &bull; {BRAND_CONTACT.phoneDisplay}
          </div>
          <Link
            to="/"
            className="self-start rounded-full bg-coya-espresso px-6 py-2.5 text-xs font-medium text-white transition hover:bg-coya-terracotta sm:self-auto"
          >
            Retour à la boutique
          </Link>
        </div>
      </div>
    </main>
  );
}

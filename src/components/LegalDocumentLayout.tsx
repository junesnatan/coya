import { Link } from 'react-router-dom';
import { BRAND_CONTACT, type LegalSectionBlock } from '../data/legal';

interface LegalDocumentLayoutProps {
  scriptLabel: string;
  title: string;
  intro: string;
  sections: LegalSectionBlock[];
}

export function LegalDocumentLayout({
  scriptLabel,
  title,
  intro,
  sections,
}: LegalDocumentLayoutProps) {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-20">
      <nav aria-label="Fil d'Ariane" className="mb-8 flex items-center gap-2 text-xs text-coya-muted">
        <Link to="/" className="hover:text-coya-terracotta transition">
          Accueil
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-coya-espresso">{title}</span>
      </nav>

      <header className="border-b border-coya-hairline pb-8 space-y-2">
        <p className="font-script text-3xl text-coya-terracotta leading-none">{scriptLabel}</p>
        <h1 className="font-display text-4xl font-medium text-coya-espresso sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl pt-2 text-sm leading-relaxed text-coya-muted sm:text-base">
          {intro}
        </p>
      </header>

      <div className="divide-y divide-coya-hairline">
        {sections.map((section) => (
          <section key={section.title} className="py-8 space-y-3">
            <h2 className="font-display text-2xl font-medium text-coya-espresso">
              {section.title}
            </h2>
            {section.paragraphs.map((text, idx) => (
              <p key={idx} className="max-w-3xl text-sm leading-relaxed text-coya-muted sm:text-base">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-coya-hairline bg-coya-stone/50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="text-xs leading-relaxed text-coya-muted">
          <strong className="text-coya-espresso">{BRAND_CONTACT.companyName}</strong> &mdash;{' '}
          {BRAND_CONTACT.address} &bull; {BRAND_CONTACT.phoneDisplay}
        </div>
        <Link
          to="/"
          className="self-start rounded-full border border-coya-hairline bg-white px-5 py-2 text-xs font-medium text-coya-espresso hover:border-coya-copper transition sm:self-auto"
        >
          Retour à la boutique
        </Link>
      </div>
    </main>
  );
}

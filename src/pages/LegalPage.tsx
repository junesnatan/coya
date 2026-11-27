import { LegalDocumentLayout } from '../components/LegalDocumentLayout';
import { LEGAL_SECTIONS } from '../data/legal';

export function LegalPage() {
  return (
    <LegalDocumentLayout
      scriptLabel="Transparence"
      title="Mentions légales"
      intro="Informations réglementaires relatives à l’éditeur de la boutique officielle COYA et à la protection des éléments de la marque."
      sections={LEGAL_SECTIONS}
    />
  );
}

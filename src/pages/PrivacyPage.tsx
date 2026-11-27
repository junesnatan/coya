import { LegalDocumentLayout } from '../components/LegalDocumentLayout';
import { PRIVACY_SECTIONS } from '../data/legal';

export function PrivacyPage() {
  return (
    <LegalDocumentLayout
      scriptLabel="Confiance"
      title="Politique de confidentialité"
      intro="Engagement de COYA Beauty Co. concernant la collecte, l’usage strictement commercial et la protection de vos données de livraison."
      sections={PRIVACY_SECTIONS}
    />
  );
}

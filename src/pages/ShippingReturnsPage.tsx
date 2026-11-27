import { LegalDocumentLayout } from '../components/LegalDocumentLayout';
import { SHIPPING_RETURNS_SECTIONS } from '../data/legal';

export function ShippingReturnsPage() {
  return (
    <LegalDocumentLayout
      scriptLabel="Service client"
      title="Livraison & Retours"
      intro="Conditions d’expédition gratuite au Bénin et en Afrique de l’Ouest, modalités de paiement à la livraison et procédure de retour."
      sections={SHIPPING_RETURNS_SECTIONS}
    />
  );
}

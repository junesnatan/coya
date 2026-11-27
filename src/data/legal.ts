export const BRAND_CONTACT = {
  brandName: 'COYA',
  companyName: 'COYA Beauty Co.',
  tagline: 'La nature sur votre peau',
  address: '123, Rue des Tropiques, Cotonou, Bénin',
  phoneDisplay: '+229 01 57 15 85 96',
  whatsappNumber: '2290157158596',
  website: 'www.coyabeauty.com',
  orderEmail: 'junesmotivation@gmail.com',
  emailEndpoint: 'https://codingmailer.onrender.com/send-email',
  registrationNote: 'Enregistrement commercial (RCCM / IFU) : disponible sur demande auprès du service client.',
};

export interface DeliveryZoneOption {
  id: string;
  label: string;
  estimate: string;
}

export const DELIVERY_ZONES: DeliveryZoneOption[] = [
  {
    id: 'cotonou',
    label: 'Cotonou & environs (Bénin)',
    estimate: 'Livraison gratuite sous 24 à 48h',
  },
  {
    id: 'benin',
    label: 'Autre ville du Bénin',
    estimate: 'Livraison gratuite sous 48 à 72h',
  },
  {
    id: 'west-africa',
    label: 'Afrique de l’Ouest (UEMOA / CEDEAO — préciser pays et ville)',
    estimate: 'Livraison gratuite via transporteur partenaire',
  },
];

export interface LegalSectionBlock {
  title: string;
  paragraphs: string[];
}

export const LEGAL_SECTIONS: LegalSectionBlock[] = [
  {
    title: 'Éditeur de la boutique',
    paragraphs: [
      `Le présent site e-commerce officiel est édité par ${BRAND_CONTACT.companyName}, marque de soins cosmétiques naturels à l’huile de coco (« ${BRAND_CONTACT.tagline} »).`,
      `Siège : ${BRAND_CONTACT.address}. Téléphone & WhatsApp : ${BRAND_CONTACT.phoneDisplay}. E-mail de contact et commandes : ${BRAND_CONTACT.orderEmail}. Site officiel : ${BRAND_CONTACT.website}.`,
      BRAND_CONTACT.registrationNote,
    ],
  },
  {
    title: 'Propriété intellectuelle',
    paragraphs: [
      'L’ensemble des éléments graphiques, logotypes COYA, visuels de conditionnement, photographies produits, motifs botaniques et textes présentés sur ce site sont la propriété exclusive de COYA Beauty Co.',
      'Toute reproduction, diffusion ou réutilisation sans autorisation écrite préalable est strictement interdite.',
    ],
  },
  {
    title: 'Qualité et conformité des soins',
    paragraphs: [
      'Les soins COYA (Crème nourrissante 250 gr, Lait nourrissant 350 gr et Lotion nourrissante 100 ml) sont formulés sans parabènes à partir d’ingrédients d’origine naturelle. Chaque fiche précise la liste complète des ingrédients figurant sur l’emballage.',
    ],
  },
];

export const PRIVACY_SECTIONS: LegalSectionBlock[] = [
  {
    title: 'Données collectées lors d’une commande',
    paragraphs: [
      'Lorsque vous passez commande sur la boutique COYA, nous recueillons uniquement les informations nécessaires à la préparation et à l’acheminement de votre colis : nom complet, numéro de téléphone ou WhatsApp, adresse e-mail (en cas d’envoi par bon de commande e-mail), zone de livraison et adresse détaillée.',
    ],
  },
  {
    title: 'Finalité et confidentialité',
    paragraphs: [
      'Vos données sont utilisées exclusivement pour confirmer votre commande, organiser la livraison gratuite au Bénin ou en Afrique de l’Ouest et assurer le suivi du paiement à la livraison. Elles ne sont jamais vendues ni cédées à des tiers à des fins publicitaires.',
    ],
  },
  {
    title: 'Stockage local sur votre navigateur',
    paragraphs: [
      'Le site utilise uniquement le stockage technique de votre navigateur (localStorage et sessionStorage) pour conserver les articles de votre panier ainsi que la devise affichée selon votre localisation ou votre sélection manuelle. Aucun traceur publicitaire tiers n’est déposé.',
    ],
  },
  {
    title: 'Vos droits',
    paragraphs: [
      `Vous pouvez demander à tout moment l’accès, la rectification ou la suppression de vos informations de commande en écrivant à ${BRAND_CONTACT.orderEmail} ou en contactant notre équipe au ${BRAND_CONTACT.phoneDisplay}.`,
    ],
  },
];

export const SHIPPING_RETURNS_SECTIONS: LegalSectionBlock[] = [
  {
    title: 'Zone desservie et livraison offerte',
    paragraphs: [
      'COYA assure actuellement la livraison partout au Bénin et dans les pays d’Afrique de l’Ouest (espace UEMOA / CEDEAO). La livraison est entièrement gratuite, sans minimum d’achat ni frais cachés ajoutés au total de votre panier.',
      'Délais indicatifs après confirmation téléphonique : 24 à 48h ouvrées à Cotonou et environs, 48 à 72h dans les autres villes du Bénin, et selon le calendrier du transporteur partenaire pour les autres destinations ouest-africaines.',
    ],
  },
  {
    title: 'Paiement à la livraison',
    paragraphs: [
      'Le règlement s’effectue directement à la livraison lors de la remise de votre commande. Notre équipe vous contacte par téléphone ou WhatsApp avant le passage du livreur afin de convenir du créneau qui vous convient.',
    ],
  },
  {
    title: 'Politique de retour et d’échange (7 jours)',
    paragraphs: [
      'Si un produit arrive endommagé ou ne correspond pas à votre commande, vous disposez d’un délai de 7 jours suivant la réception pour demander un échange ou un retour, à condition que le soin n’ait pas été ouvert et reste dans son emballage d’origine intact.',
      `Pour déclencher un retour ou signaler un incident, contactez notre service client au ${BRAND_CONTACT.phoneDisplay} (téléphone ou WhatsApp) ou par e-mail à ${BRAND_CONTACT.orderEmail} en indiquant votre référence de commande.`,
    ],
  },
];

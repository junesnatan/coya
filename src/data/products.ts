import type { CurrencyCode } from '../utils/currency';
import cremeStudio from '../assets/coya/creme-studio.webp';
import cremeFront from '../assets/coya/creme-front.webp';
import cremeOpen from '../assets/coya/creme-open.webp';
import cremeTexture from '../assets/coya/creme-texture.webp';
import cremeLid from '../assets/coya/creme-lid.webp';
import cremeDuo from '../assets/coya/creme-duo.webp';
import cremeStack from '../assets/coya/creme-stack.webp';
import cremeLabelBack from '../assets/coya/creme-label-back.webp';
import laitStudio from '../assets/coya/lait-studio.webp';
import laitDuo from '../assets/coya/lait-duo.webp';
import laitDetail from '../assets/coya/lait-detail.webp';
import lotionRefined from '../assets/coya/lotion-refined.webp';
import lotionStudio from '../assets/coya/lotion-studio.webp';
import lotionOpen from '../assets/coya/lotion-open.webp';
import lotionBox from '../assets/coya/lotion-box.webp';
import lotionLabel from '../assets/coya/lotion-label.webp';

export type ProductId = 'creme' | 'lait' | 'lotion';

export interface ProductGalleryItem {
  src: string;
  alt: string;
}

export interface Product {
  id: ProductId;
  name: string;
  fullTitle: string;
  subtitle: string;
  volume: string;
  prices: Record<CurrencyCode, number>;
  tagline: string;
  shortDescription: string;
  ingredients: string[];
  certificationNote: string;
  usage: string;
  ecoNotes: string[];
  gallery: ProductGalleryItem[];
  hoverImage: string;
  route: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'creme',
    name: 'Crème COYA',
    fullTitle: "Crème nourrissante à l'huile de coco",
    subtitle: 'Hydratation profonde & texture riche non grasse',
    volume: '250 gr',
    prices: {
      EUR: 29.9,
      XOF: 19500,
      USD: 32.9,
    },
    tagline: 'Hydrate et sublime votre peau avec l’essence pure de la noix de coco.',
    shortDescription:
      'Une crème onctueuse à absorption complète qui nourrit intensément les peaux sèches et révèle un éclat satiné dès la première application.',
    ingredients: [
      'Huile de coco vierge',
      'Beurre de karité',
      "Extrait d'aloe vera",
      'Vitamine E',
    ],
    certificationNote: 'C’est bio et sans parabènes',
    usage:
      "Appliquer sur peau propre et sèche, en massant délicatement jusqu'à absorption complète.",
    ecoNotes: [
      'Pot recyclable pensé pour préserver la pureté des actifs',
      'Ingrédients issus de pratiques agricoles responsables',
      'Certifié bio • 100 % naturel',
    ],
    gallery: [
      { src: cremeStudio, alt: 'Pot de Crème nourrissante COYA 250 gr vu de face' },
      { src: cremeOpen, alt: 'Pot de Crème COYA ouvert avec son couvercle cuivré' },
      { src: cremeTexture, alt: 'Texture onctueuse de la Crème COYA dans son pot ouvert' },
      { src: cremeLid, alt: 'Crème COYA ouverte avec couvercle en métal brossé' },
      { src: cremeFront, alt: 'Packshot original Crème COYA 250 gr' },
      { src: cremeDuo, alt: 'Vue recto et verso éco-responsable de la Crème COYA 250 gr' },
      { src: cremeStack, alt: 'Trois pots de Crème nourrissante COYA 250 gr' },
      { src: cremeLabelBack, alt: 'Étiquette et engagements environnementaux Crème COYA 250 gr' },
    ],
    hoverImage: cremeTexture,
    route: '/produit/creme',
  },
  {
    id: 'lait',
    name: 'Lait COYA',
    fullTitle: "Lait nourrissant à l'huile de coco",
    subtitle: 'Émulsion fluide & douceur quotidienne',
    volume: '350 gr',
    prices: {
      EUR: 19.9,
      XOF: 13000,
      USD: 21.9,
    },
    tagline: 'Hydrate et sublime votre peau avec l’essence pure de la noix de coco.',
    shortDescription:
      'Un lait corporel fluide et soyeux qui pénètre rapidement sans effet collant, idéal pour assouplir et protéger la peau chaque jour.',
    ingredients: [
      'Huile de coco bio',
      'Beurre de karité',
      "Extrait d'aloe vera",
      'Vitamine E',
    ],
    certificationNote: 'C’est bio et sans parabènes',
    usage:
      "Appliquer sur peau propre et sèche, en massant délicatement jusqu'à absorption complète.",
    ecoNotes: [
      'Flacon 350 gr entièrement recyclable à recycler après utilisation',
      'Matériaux éco-responsables et respectueux de la nature',
      'Certifié bio • 100 % naturel',
    ],
    gallery: [
      { src: laitStudio, alt: 'Flacon Lait nourrissant COYA 350 gr en studio' },
      { src: laitDuo, alt: 'Flacons recto et verso du Lait COYA 350 gr' },
      {
        src: laitDetail,
        alt: 'Détail des ingrédients et engagements du Lait COYA 350 gr',
      },
    ],
    hoverImage: laitDetail,
    route: '/produit/lait',
  },
  {
    id: 'lotion',
    name: 'Lotion COYA',
    fullTitle: "Lotion nourrissante à l'huile de coco",
    subtitle: 'Élixir pipette fraîcheur, lavande & camomille',
    volume: '100 ml',
    prices: {
      EUR: 24.9,
      XOF: 16500,
      USD: 26.9,
    },
    tagline:
      'Hydrate et nourrit profondément votre peau grâce à l’huile de coco pure, pour une douceur et un éclat naturel.',
    shortDescription:
      'Présentée dans un flacon pipette en verre accompagné de son étui cylindrique botanique, la Lotion COYA associe huile de coco pressée à froid, lavande apaisante et camomille.',
    ingredients: [
      'Huile de coco pressée à froid',
      'Beurre de karité',
      "Extrait d'aloe vera",
      'Vitamine E',
      'Huile essentielle de lavande',
      'Extrait de camomille',
    ],
    certificationNote: 'C’est bio et sans parabènes',
    usage:
      "Appliquer sur peau propre et sèche, en massant délicatement jusqu'à absorption complète.",
    ecoNotes: [
      'Flacon en verre avec pipette bois et étui cylindrique éco-conçu',
      'Réduction de l’empreinte carbone à chaque étape de production',
      'Certifié bio • 100 % naturel',
    ],
    gallery: [
      { src: lotionRefined, alt: 'Flacon pipette Lotion COYA 100 ml et son étui cylindrique' },
      { src: lotionOpen, alt: 'Coffret ouvert et flacon compte-gouttes Lotion COYA' },
      { src: lotionBox, alt: 'Présentation studio du coffret et du flacon Lotion COYA 100 ml' },
      { src: lotionStudio, alt: 'Rendu original coffret et flacon Lotion COYA 100 ml' },
      { src: lotionLabel, alt: 'Détail de la formule complète sur l’étiquette Lotion COYA 100 ml' },
    ],
    hoverImage: lotionOpen,
    route: '/produit/lotion',
  },
];

export interface RitualStep {
  stepLabel: string;
  productId: ProductId;
  actionTitle: string;
  detail: string;
}

export const RITUAL_STEPS: RitualStep[] = [
  {
    stepLabel: 'Première étape',
    productId: 'lotion',
    actionTitle: 'Préparer & illuminer avec la Lotion 100 ml',
    detail:
      'Quelques gouttes à la pipette sur peau propre pour apaiser grâce à la lavande et à la camomille et réveiller l’éclat naturel.',
  },
  {
    stepLabel: 'Deuxième étape',
    productId: 'lait',
    actionTitle: 'Assouplir au quotidien avec le Lait 350 gr',
    detail:
      'Une application fluide sur l’ensemble du corps pour hydrater durablement avec légèreté et laisser la peau veloutée.',
  },
  {
    stepLabel: 'Troisième étape',
    productId: 'creme',
    actionTitle: 'Sceller l’hydratation avec la Crème 250 gr',
    detail:
      'Sur le visage et les zones sèches, le duo huile de coco vierge et beurre de karité protège et sublime la barrière cutanée.',
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((product) => product.id === id);
}

# COYA — Spécification de Conception E-Commerce

**Date :** 26 novembre 2026 (mise à jour finale 27–30 novembre 2026)  
**Marque :** COYA Beauty Co. (*« La nature sur votre peau »*) — 123, Rue des Tropiques, Cotonou, Bénin (`www.coyabeauty.com` — `+229 01 57 15 85 96`)  
**Approche retenue :** Application React + Vite + Tailwind CSS moderne (Approche 2)  
**Direction artistique finale (référence utilisateur Pebble — Wellina + palette COYA) :** Structure éditoriale *Pebble Wellina* avec typographies **`Instrument Serif`** (titres éditoriaux normal/italique) + **`Geist`** (corps et UI) + **`Alex Brush`** (signature *« La nature sur votre peau »*) sur les couleurs COYA (`#FAF8F4` ivoire, `#F2EFE9`/`#ECE8DF` pierre, `#2B1B16` expresso, `#183D28` forêt, `#8F492E` terracotta, `#1F6F43` émeraude).  

> **Amendements validés suite aux retours visuels finaux :**
> - Carrousel **Hero réduit à 2 diapositives** (`L'éclat naturel sur votre peau.` et `Hydrate, nourrit, sublime.`), avec visuels éditoriaux générés sur mesure (`hero-elixir.webp`, `hero-maison.webp`).
> - **Suppression du mockup de panneau publicitaire urbain** (`campaign-billboard` retiré) et ajout de photographies contextuelles / packshots studio raffinés (`creme-studio.webp`, `lait-studio.webp`, `lotion-refined.webp`, `ritual-lifestyle.webp`, `story-atelier.webp`) conservant fidèlement les emballages COYA réels en galerie.
> - **Suppression des petits surtitres de début de section** pour une hiérarchie éditoriale épurée fidèle à Wellina.
> - Alignement de toutes les pages système et modales sur le thème Wellina : fiche produit avec rail vertical gauche, double bouton *Ajouter au panier* / *Commander maintenant*, tiroir panier avec jauge livraison offerte & cross-sell rituel, modale de commande éditoriale scindée, pied de page sombre `#2B1B16` et pages légales éditoriales à onglets pilules.

---

## 1. Intention et Objectifs

### Pourquoi cette refonte
Hisser **COYA** au rang de marque cosmétique naturelle de référence grâce à un site e-commerce moderne, minimaliste et très élégant, fidèle aux ressources graphiques réelles de la marque ([DOSSIER COYA](file:///c:/Users/Camille/Desktop/coya/DOSSIER%20COYA-20261126T155326Z-1-001.zip) et [site coya](file:///c:/Users/Camille/Desktop/coya/site%20coya-20261126T155322Z-1-001.zip)).

L'ancien prototype statique souffrait d'incohérences majeures : photo d'accueil Unsplash hors-sujet, classes Tailwind v2 personnalisées inactives, panier bloqué sur la page d'accueil, alertes navigateur intrusives, et surtout des contenances/ingrédients inexacts par rapport aux étiquettes imprimées sur les packagings.

### Objectifs (Goals)
- Créer une vitrine e-commerce haut de gamme en français (`lang="fr"`) portée par une direction artistique minimaliste, des respirations généreuses et une **police script** raffinée (*Alex Brush*).
- Mettre en scène les visuels réels du dossier COYA (détourages haute résolution, pots ouverts montrant la texture de la crème, flacon pipette + étui cylindrique de la lotion, recto/verso du lait avec les engagements écologiques, motif botanique coco-palmes, campagne éditoriale).
- Corriger l'intégralité des fiches produits selon les emballages physiques : **Crème 250 gr**, **Lait 350 gr**, **Lotion 100 ml**, ingrédients exacts et mode d'application.
- Détecter automatiquement la devise selon la localisation du visiteur (**FCFA / XOF**, **EUR €**, **USD $**) sans ralentir ni bloquer l'affichage, tout en permettant un changement manuel discret.
- Offrir un parcours d'achat fluide, rassurant et adapté au marché ouest-africain : **livraison gratuite au Bénin et partout en Afrique de l'Ouest**, **paiement à la livraison**, tiroir panier latéral persistant (`localStorage`), envoi de commande par e-mail (`codingmailer`) ou via WhatsApp (`+229 01 57 15 85 96`), et pages légales complètes dès la v1 (*Mentions légales*, *Politique de confidentialité*, *Livraison & Retours*).

### Hors-périmètre (Non-Goals)
- Pas de base de données serveur, de comptes clients/authentification ni de back-office d'administration.
- Pas de passerelle de paiement en ligne par carte bancaire ou API Mobile Money (le règlement se fait à la livraison).
- Pas d'expédition hors Afrique de l'Ouest pour le moment (les visiteurs d'autres continents peuvent consulter les tarifs dans leur devise locale, mais les zones de livraison disponibles à la commande couvrent le Bénin et l'Afrique de l'Ouest).
- Pas de version multilingue en v1 (tous les packagings et contenus sont en français).
- Les deux archives `.zip` originales présentes à la racine doivent être conservées intactes.

### Anti-objectifs (Anti-Goals)
- Aucun effet « template générique » : pas de cartes identiques avec ombres grises flottantes (`rgba(0,0,0,.1)`), pas d'étiquettes `01 / 02 / 03` décoratives sans séquence réelle, pas de surtitres systématiques en MAJUSCULES espacées ni de flèches `→` ajoutées sur chaque bouton.
- Aucune photo stock générique remplaçant les vrais packagings COYA, ni visuel avec un mauvais grammage sur un autre produit.
- Aucune `alert()` native du navigateur.
- Aucun numéro d'immatriculation juridique fictif inventé (les champs administratifs éventuels tels que RCCM/IFU sont regroupés proprement dans un fichier de configuration dédié ou formulés sans fausses données).

---

## 2. Contraintes et Stack Technique

### Stack technique
- **Framework :** React 18+ avec Vite (TypeScript)
- **Routage :** `react-router-dom` (`BrowserRouter`) couvrant :
  - `/` (Accueil éditorial & boutique)
  - `/produit/creme`, `/produit/lait`, `/produit/lotion` (Fiches produits détaillées)
  - `/mentions-legales`, `/confidentialite`, `/livraison-retours` (Pages légales et garanties client)
  - Redirections de compatibilité depuis les anciennes URL (`/creme.html` → `/produit/creme`, `/lait.html` → `/produit/lait`, `/lotion.html` → `/produit/lotion`) et fichiers de réécriture statique (`public/_redirects`, `public/.htaccess`, `vercel.json`) pour un déploiement direct sur tout hébergeur statique.
- **Styles :** Tailwind CSS + variables CSS personnalisées pour les jetons de marque COYA.
- **Icônes :** `lucide-react` (traits fins 1.5px minimalistes).
- **Tests :** Vitest + React Testing Library + jsdom (tests unitaires et d'intégration sur la détection de devise, le panier, la validation légale et la soumission de commande).

### Contraintes sur les ressources visuelles
- Les images source du `DOSSIER COYA` pèsent jusqu'à `11,8 Mo` (`4000×3000px`). Le constructeur doit extraire et optimiser les visuels nécessaires dans `src/assets/coya/` en PNG/WebP optimisés (largeur max `1400px` pour les visuels éditoriaux, `1000px` pour les produits, en préservant impérativement la transparence alpha sur les visuels détourés et le motif `100 ml.png`).
- **Numéro de téléphone officiel affiché sur le site :** `+229 01 57 15 85 96` (format béninois à 10 chiffres figurant sur les visuels de campagne `DOSSIER COYA/mockup.png` et `Free City Advertisement Billboard Mockup.png`, plutôt que l'ancien format à 8 chiffres imprimé sur les anciens fichiers d'étiquettes).
- Le dossier temporaire `.superpowers/` généré lors du brainstorming doit être ignoré dans `.gitignore`.

---

## 3. Système de Design (Option A — *Atelier Botanique Ivoire*)

### Palette de couleurs (issue des emballages COYA)
| Jeton | Valeur Hex | Rôle |
|---|---|---|
| `--coya-ivory` | `#FAF8F4` | Fond principal lumineux (galerie minimaliste) |
| `--coya-stone` | `#ECE8DF` | Piédestal produits & surfaces secondaires (échantillonné sur `100 ml (2).png`) |
| `--coya-espresso` | `#2B1B16` | Encre principale pour les titres et textes à fort contraste |
| `--coya-terracotta` | `#8F492E` | Accent identitaire de marque (CTAs principaux, script signature, `COYA.png`) |
| `--coya-emerald` | `#1F6F43` | Sceau botanique (*Certifié bio*, *100% Natural*, *Livraison offerte*, badges contenance) |
| `--coya-copper` | `#C28E66` | Touche subtile inspirée du couvercle cuivré (bordures actives, survols délicats) |
| `--coya-hairline` | `#E2DBD0` | Filets séparateurs fins `1px` |

### Typographie (Google Fonts)
1. **Police Script (`--font-script`) :** `'Alex Brush', cursive`
   - *Usage précis :* signature *« La nature sur votre peau »*, accents calligraphiques d'ouverture de section (*« L'Essence pure »*, *« Le Rituel quotidien »*, *« Maison COYA »*). Jamais utilisée pour le corps de texte, les listes d'ingrédients, les prix ou les petits libellés d'interface.
2. **Police Éditoriale (`--font-display`) :** `'Cormorant Garamond', Georgia, serif` (graisses 400, 500, 600, italique 400)
   - *Usage :* grands titres (`h1`, `h2`), noms des soins, citations éditoriales, titres des pages légales.
3. **Police Interface & Corps (`--font-sans`) :** `'DM Sans', system-ui, sans-serif` (graisses 400, 500, 600)
   - *Usage :* barre de navigation, descriptions, ingrédients, tableaux de détails, prix, tiroir panier et formulaire de commande.

### Principes d'agencement et de sobriété
- **Navigation fixe épurée (`72px`) :** Logo transparent COYA à gauche (`site coya/logo.png`), 3 liens concis au centre (`Collection`, `Le Rituel`, `Engagements`), sélecteur de devise discret (`FCFA` / `EUR €` / `USD $`) et bouton panier avec compteur à droite. Menu tiroir responsive sur mobile.
- **Hero asymétrique éditorial :** À gauche, la signature en script *Alex Brush* (« La nature sur votre peau »), titre *Cormorant Garamond*, courte phrase d'accroche mentionnant le soin bio & la livraison offerte en Afrique de l'Ouest, et bouton pill terracotta (« Découvrir la collection »). À droite, le pot ouvert flottant (`site coya/creme.png` — voir correspondance exacte section 4) sur un voile botanique discret du motif coco-palmes (`100 ml.png` à très faible opacité ~`0.07`).
- **Alignement et rythme :** Texte ferré à gauche sur les fiches et blocs éditoriaux (`max-width` de lecture < 70 caractères), intitulés en casse de phrase (*sentence case*), séparation par filets fins `#E2DBD0` et respiration verticale généreuse. Respect strict de `prefers-reduced-motion` et focus clavier visible sur tous les éléments interactifs.

---

## 4. Catalogue Produits Exact & Correspondance des Fichiers Source

> **Note importante sur les noms de fichiers dans `site coya/` :** dans l'archive source, deux noms sont visuellement inversés — `site coya/mockup.png` (1080×1080) représente le **pot de crème fermé de face** et `site coya/creme.png` (2000×2000) représente le **pot ouvert flottant avec couvercle cuivré**. Le constructeur doit se fier au **contenu visuel** ci-dessous et nommer les fichiers optimisés proprement (`creme-front.png`, `creme-open.png`, etc.).

### 1. Crème Nourrissante à l'Huile de Coco (`id: "creme"`)
- **Route :** `/produit/creme` (redirection `/creme.html`)
- **Contenance :** `250 gr`
- **Prix de référence :** `29,90 €` | `19 500 FCFA` | `$32.90`
- **Accroche emballage :** *Hydrate et sublime votre peau avec l'essence pure de la noix de coco.*
- **Description courte :** Texture riche et onctueuse à absorption complète, pensée pour nourrir intensément les peaux sèches sans fini gras.
- **Ingrédients exacts :** Huile de coco vierge, Beurre de karité, Extrait d'aloe vera, Vitamine E — *Formule certifiée bio et sans parabènes.*
- **Utilisation :** Appliquer sur peau propre et sèche, en massant délicatement jusqu'à absorption complète.
- **Galerie multi-angles (dans l'ordre) :**
  1. `site coya/mockup.png` → `creme-front.png` (pot fermé face transparente — image principale)
  2. `site coya/creme.png` → `creme-open.png` (pot ouvert flottant avec couvercle cuivré — également utilisé en Hero)
  3. `DOSSIER COYA/3333333333.png` → `creme-texture.webp` (vue plongeante révélant la texture onctueuse)
  4. `DOSSIER COYA/4444444.png` → `creme-lid.webp` (pot ouvert avec couvercle brossé)
  5. `DOSSIER COYA/55555555555.png` → `creme-duo.webp` (double vue face et verso éco-responsable)
  6. `DOSSIER COYA/22222222222222.png` → `creme-stack.webp` (empilement de trois pots)
  7. `DOSSIER COYA/La nature sur votre peau (2).png` → `creme-label-back.webp` (étiquette déployée `250 gr` & engagements éco-responsables — optionnelle en dernier angle technique)

### 2. Lait Nourrissant à l'Huile de Coco (`id: "lait"`)
- **Route :** `/produit/lait` (redirection `/lait.html`)
- **Contenance :** `350 gr`
- **Prix de référence :** `19,90 €` | `13 000 FCFA` | `$21.90`
- **Accroche emballage :** *Hydrate et sublime votre peau avec l'essence pure de la noix de coco.*
- **Description courte :** Émulsion fluide, légère et soyeuse pour envelopper le corps de douceur au quotidien, en toute saison.
- **Ingrédients exacts :** Huile de coco bio, Beurre de karité, Extrait d'aloe vera, Vitamine E — *Formule certifiée bio et sans parabènes.*
- **Utilisation :** Appliquer sur peau propre et sèche, en massant délicatement jusqu'à absorption complète.
- **Galerie multi-angles (sans jamais inclure d'étiquette `250 gr`) :**
  1. `site coya/lait.png` → `lait-duo.png` (double flacon `350 gr` face & dos transparent — image principale)
  2. `lait-detail.png` : recadrage haute définition sur la partie droite/dos du flacon dans `site coya/lait.png` mettant en valeur les engagements éco-responsables et la composition exacte (pour le survol de carte et la galerie produit).

### 3. Lotion Nourrissante à l'Huile de Coco (`id: "lotion"`)
- **Route :** `/produit/lotion` (redirection `/lotion.html`)
- **Contenance :** `100 ml`
- **Prix de référence :** `24,90 €` | `16 500 FCFA` | `$26.90`
- **Accroche emballage :** *Hydrate et nourrit profondément votre peau grâce à l'huile de coco pure, pour une douceur et un éclat naturel.*
- **Description courte :** Élixir botanique en flacon pipette avec étui cylindrique éco-conçu, enrichi à la lavande et à la camomille pour apaiser et illuminer le teint.
- **Ingrédients exacts :** Huile de coco pressée à froid, Beurre de karité, Extrait d'aloe vera, Vitamine E, Huile essentielle de lavande, Extrait de camomille — *Formule certifiée bio et sans parabènes.*
- **Utilisation :** Appliquer sur peau propre et sèche, en massant délicatement jusqu'à absorption complète.
- **Galerie multi-angles :**
  1. `site coya/lotion.png` → `lotion-studio.png` (flacon pipette & étui botanique cylindrique — image principale)
  2. `DOSSIER COYA/7777777777.png` → `lotion-open.webp` (coffret ouvert & pipette en verre)
  3. `DOSSIER COYA/8888888.png` → `lotion-box.webp` (coffret fermé et flacon en studio)
  4. `DOSSIER COYA/100 ml (1).png` → `lotion-label.webp` (détail graphique de l'étiquette `100 ml`)

### Sections éditoriales d'accueil
1. **Hero asymétrique :** Signature script + présentation gamme + `creme-open.png`.
2. **Bandeau de réassurance minimaliste (3 garanties réelles) :** *Certifié bio & sans parabènes* • *Livraison gratuite en Afrique de l'Ouest* • *Paiement à la livraison*.
3. **Collection des 3 soins :** Grille 3 colonnes sur piédestaux `#ECE8DF`, hover discret révélant l'angle secondaire (`creme-texture.webp` pour Crème, `lait-detail.png` pour Lait, `lotion-open.webp` pour Lotion), lien vers la fiche produit + bouton direct *« Ajouter au panier »* avec prix dans la devise détectée.
4. **Le Rituel complet (3 étapes) :** *Lotion 100 ml (préparer & illuminer)* → *Lait 350 gr (assouplir au quotidien)* → *Crème 250 gr (sceller l'hydratation)*, avec un bouton pratique *« Ajouter le rituel complet (3 soins) »*.
5. **Engagements & Maison COYA :** Mise en avant fidèle des textes du verso de vos packagings (emballage entièrement recyclable et éco-conçu, ingrédients issus de pratiques agricoles responsables, réduction de l'empreinte carbone, certifié bio, 100 % naturel, sans parabènes), accompagnée du visuel campagne (`DOSSIER COYA/mockup.png` et `Free City Advertisement Billboard Mockup.png`) et de l'ancrage à Cotonou.
6. **Pied de page minimaliste :** Logo, adresse (`123, Rue des Tropiques, Cotonou, Bénin`), téléphone (`+229 01 57 15 85 96`), site (`www.coyabeauty.com`), liens collection, **liens légaux obligatoires (`Mentions légales`, `Confidentialité`, `Livraison & Retours`)**, sélecteur de devise, et mention © 2026 COYA Beauty Co.

---

## 5. Système de Devise Automatique selon la Position

### Architecture (`CurrencyContext` + `src/utils/currency.ts`)
- **Devises supportées :** `'XOF'` (FCFA), `'EUR'` (€), `'USD'` ($).
- **Formatage :**
  - `XOF` : entier espacé + `FCFA` (ex. `19 500 FCFA`)
  - `EUR` : deux décimales avec virgule + `€` (ex. `29,90 €`)
  - `USD` : `$` + deux décimales (ex. `$32.90`)
- **Résolution cohérente sans clignotement (2 étapes strictement alignées) :**
  1. **État initial synchrone (0 ms) :**
     - Si `localStorage.getItem('coya_currency_manual')` existe (`XOF` | `EUR` | `USD`), l'utiliser immédiatement et ne pas écraser par géolocalisation.
     - Sinon, consulter `sessionStorage.getItem('coya_currency_geo')` ; s'il est absent, inférer immédiatement depuis le fuseau horaire (`Intl.DateTimeFormat().resolvedOptions().timeZone`) :
       - Fuseaux zone Franc CFA (`Africa/Porto-Novo`, `Africa/Abidjan`, `Africa/Dakar`, `Africa/Lome`, `Africa/Ouagadougou`, `Africa/Bamako`, `Africa/Niamey`, `Africa/Bissau`, `Africa/Douala`, `Africa/Libreville`, `Africa/Brazzaville`, `Africa/Ndjamena`, `Africa/Bangui`, `Africa/Malabo`) → `'XOF'`
       - Fuseaux Amériques (`America/*`) → `'USD'`
       - Europe et tout autre fuseau par défaut (y compris le reste du monde hors zone CFA/Amériques) → `'EUR'`
  2. **Affinement asynchrone par IP (uniquement si aucun choix manuel ni cache de session) :**
     - Appel `fetch` HTTPS avec timeout strict de `1800 ms` vers `https://ipapi.co/json/`, avec bascule vers `https://ipwho.is/` en cas d'échec.
     - Correspondance ISO **identique** à l'étape 1 (zéro clignotement pour les visiteurs hors-CFA/Amériques) :
       - Pays zone Franc CFA (`BJ, CI, SN, TG, BF, ML, NE, GW, CM, GA, CG, TD, CF, GQ`) → `'XOF'`
       - Amériques (`US, CA, MX, BR, AR, CO, CL, PE, ...`) → `'USD'`
       - Europe & reste du monde → `'EUR'`
     - Mémorisation dans `sessionStorage` (`coya_currency_geo` et libellé pays si fourni).
- **Contrôle utilisateur :** Sélecteur discret dans la barre de navigation et le pied de page permettant de basculer à tout moment (`localStorage` `coya_currency_manual`), avec mention du statut (*« Détecté : Bénin (FCFA) »* ou *« Choix manuel »*).

---

## 6. Panier Persistant, Livraison Gratuite et Tunnel de Commande

### Panier (`CartContext` + `CartDrawer`)
- Stockage dans `localStorage` sous la clé `coya_cart` (liste de `{ id, quantity }` résolue dynamiquement depuis `src/data/products.ts` pour suivre instantanément la devise active).
- Tiroir latéral droit accessible depuis toutes les pages :
  - Liste des articles avec miniature, volume (`250 gr`, `350 gr`, `100 ml`), boutons `-` / `+`, suppression.
  - Ligne dédiée claire : **Livraison (Bénin & Afrique de l'Ouest) : Gratuite** + **Total à payer à la livraison** dans la devise active.
  - Bouton principal **« Finaliser la commande »**.
- Accessible au clavier (`Escape` pour fermer, `aria-label` explicites, retour visuel discret lors d'un ajout).

### Finalisation de commande (`CheckoutModal`)
- Encart informatif en tête du formulaire : **« Livraison offerte au Bénin et en Afrique de l'Ouest — Paiement à la livraison »**.
- Champs du formulaire :
  - Nom complet (`required`)
  - Numéro de téléphone / WhatsApp (`required`)
  - Adresse e-mail (`required` pour l'envoi e-mail, optionnelle pour le raccourci WhatsApp)
  - Zone de livraison (`required`) : *Cotonou & environs (Bénin)*, *Autre ville du Bénin*, *Afrique de l'Ouest (CEDEAO / UEMOA — préciser pays et ville)*
  - Ville, quartier & repères de livraison (`required`)
  - Case à cocher obligatoire : *« J'accepte la [Politique de confidentialité](/confidentialite) et les conditions de [Livraison & Retours](/livraison-retours) »*
- **Deux options de soumission :**
  1. **Confirmer ma commande (E-mail — principal) :**
     - Valide tous les champs requis (y compris e-mail et consentement légal).
     - Requête `POST` JSON vers `https://codingmailer.onrender.com/send-email` avec `{ to: "junesmotivation@gmail.com", subject: "Nouvelle Commande - COYA", message }` incluant référence générée (`COYA-XXXXXX`), mode *Paiement à la livraison*, *Livraison gratuite*, zone et adresse complètes, détail des produits, devise et total.
     - État de chargement, affichage d'erreur en ligne en cas d'échec sans perdre le panier ; en cas de succès : vidage du panier + écran de confirmation sur place affichant le numéro de référence, le récapitulatif et le rappel clair *« Notre équipe vous contactera sous peu pour confirmer l'horaire de livraison. Le règlement se fera à la réception de votre colis. »*
  2. **Commander via WhatsApp (secondaire) :**
     - Vérifie le consentement légal et les coordonnées de livraison saisies (nom, téléphone, zone, ville/quartier — sans exiger l'adresse e-mail si elle est vide), puis ouvre `https://wa.me/2290157158596?text=...` dans un nouvel onglet avec le récapitulatif complet pré-rempli.
     - **Gestion sûre du panier :** comme l'application ne peut pas savoir si l'utilisateur a finalement appuyé sur « Envoyer » dans WhatsApp, le panier n'est pas effacé brutalement ; le modal affiche une confirmation claire avec deux boutons : **« J'ai envoyé sur WhatsApp (vider le panier) »** et **« Conserver mon panier »**.

---

## 7. Pages Légales et Informations d'Entreprise (v1)

Accessibles depuis le pied de page de toutes les pages et depuis les liens du tunnel de commande (`src/data/legal.ts` centralise les coordonnées pour édition facile) :
1. **`/mentions-legales` :** Éditeur (**COYA Beauty Co.**, 123 Rue des Tropiques, Cotonou, Bénin ; Tél : `+229 01 57 15 85 96` ; Web : `www.coyabeauty.com` ; Contact : `junesmotivation@gmail.com`), mention propre des informations d'enregistrement commercial (à renseigner ultérieurement dans `src/data/legal.ts` si publication avec RCCM/IFU), propriété intellectuelle des visuels et de la marque COYA, et hébergement.
2. **`/confidentialite` :** Nature des données collectées lors d'une commande (nom, téléphone, e-mail, adresse de livraison), finalité exclusive (traitement et livraison en Afrique de l'Ouest), durée de conservation limitée à la gestion commerciale, stockage local navigateur strictement fonctionnel (`coya_cart`, `coya_currency_manual`, `coya_currency_geo`) sans cookies publicitaires, et droit d'accès/suppression via `junesmotivation@gmail.com` ou `+229 01 57 15 85 96`.
3. **`/livraison-retours` :** Zone couverte (Bénin et Afrique de l'Ouest), frais de livraison (100 % gratuits), délais indicatifs (Cotonou 24–48h, autres villes du Bénin 48–72h, Afrique de l'Ouest selon transporteur confirmé par téléphone/WhatsApp), modalité de règlement (paiement à la livraison), et politique de retour/échange (produit non ouvert dans son emballage d'origine sous 7 jours après réception, prise en charge via `+229 01 57 15 85 96`).

---

## 8. Choix Proposés & Décisions Prises par l'Équipe

Pour votre lecture finale, voici les points que j'ai tranchés directement afin de garantir un document sans ambiguïté :
1. **Grille tarifaire multi-devises :** `29,90 € / 19 500 FCFA / $32.90` (Crème 250 gr), `19,90 € / 13 000 FCFA / $21.90` (Lait 350 gr) et `24,90 € / 16 500 FCFA / $26.90` (Lotion 100 ml), centralisés dans `src/data/products.ts`.
2. **Correction des visuels et coordonnées :** Réaffectation des fichiers `site coya/mockup.png` (pot fermé) et `site coya/creme.png` (pot ouvert) selon leur vrai contenu, exclusion de l'étiquette `250 gr` de la fiche du Lait `350 gr` au profit d'un zoom propre sur le verso du flacon `350 gr`, et standardisation sur le numéro à 10 chiffres `+229 01 57 15 85 96`.
3. **Repli devise cohérent & protection du panier WhatsApp :** Les visiteurs hors zone CFA et hors Amériques reçoivent `EUR` de manière synchrone et asynchrone (zéro saut d'affichage), et le bouton WhatsApp demande le consentement légal et l'adresse de livraison sans vider le panier tant que l'acheteur ne confirme pas son envoi.
4. **Délais indicatifs et fenêtre de retour (7 jours produit non ouvert) :** Formulés de manière standard et centralisés dans `src/data/legal.ts` pour être ajustés en une ligne si besoin.

---

## 9. Ce qui reste à la charge du développeur (Builder Scope)

- Initialiser le projet Vite + React + TypeScript + Tailwind CSS à la racine de `c:\Users\Camille\Desktop\coya` (tout en préservant les deux `.zip` intacts).
- Extraire et optimiser les visuels depuis les archives vers `src/assets/coya/` (y compris la création du zoom propre `lait-detail.png` depuis `site coya/lait.png`).
- Implémenter les contextes (`CurrencyContext`, `CartContext`), composants (`Navbar`, `Hero`, `ProductCard`, `CartDrawer`, `CheckoutModal`, `Footer`), pages (`HomePage`, `ProductPage`, `LegalPage`, `PrivacyPage`, `ShippingReturnsPage`) et redirections statiques.
- Écrire et exécuter la suite de tests automatisés (Vitest + Testing Library) ainsi qu'une vérification visuelle réelle sur navigateur desktop et mobile.

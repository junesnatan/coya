# COYA E-Commerce Storefront Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimalist, couture-grade French e-commerce web application for **COYA** (*La nature sur votre peau*) using React, Vite, TypeScript, and Tailwind CSS, showcasing optimized real brand assets, *Alex Brush* script typography, location-based automatic currency switching (`XOF` / `EUR` / `USD`), persistent cart drawer, dual email/WhatsApp checkout with free West Africa delivery & payment on delivery, and complete legal pages.

**Architecture:** Client-side SPA (`BrowserRouter`) backed by centralized typed catalog and legal data (`src/data/products.ts`, `src/data/legal.ts`), two React contexts (`CurrencyContext` with synchronous timezone + async IP geolocation resolution and `CartContext` backed by `localStorage`), modular storefront sections/pages, and static-host SPA fallback configs. Original `.zip` archives at repo root remain untouched; web-optimized images are extracted into `src/assets/coya/` via a reproducible asset script.

**Tech Stack:** Vite, React 18+, TypeScript, Tailwind CSS, `react-router-dom`, `lucide-react`, Vitest, `@testing-library/react`, `@testing-library/user-event`, `jsdom`.

**Spec:** `docs/superpowers/specs/2026-11-26-coya-ecommerce-design.md`

## Global Constraints

- Brand palette: `--coya-ivory: #FAF8F4`, `--coya-stone: #ECE8DF`, `--coya-espresso: #2B1B16`, `--coya-terracotta: #8F492E`, `--coya-emerald: #1F6F43`, `--coya-copper: #C28E66`, `--coya-hairline: #E2DBD0`.
- Typography: `'Alex Brush', cursive` (script signature & poetic section flourishes only), `'Cormorant Garamond', Georgia, serif` (display headings & product names), `'DM Sans', system-ui, sans-serif` (UI, body, ingredients, prices, forms).
- Exact packaging specs: Crème `250 gr` (`29,90 € / 19 500 FCFA / $32.90`), Lait `350 gr` (`19,90 € / 13 000 FCFA / $21.90`), Lotion `100 ml` (`24,90 € / 16 500 FCFA / $26.90`).
- Official contact: `COYA Beauty Co.`, `123, Rue des Tropiques, Cotonou, Bénin`, `+229 01 57 15 85 96`, `www.coyabeauty.com`, order email target `junesmotivation@gmail.com` via `https://codingmailer.onrender.com/send-email`.
- Delivery & payment policy: Free delivery across Benin and West Africa (`Livraison offerte`), payment on delivery (`Paiement à la livraison`).
- Anti-goals enforced: sentence-case microcopy (no ALL-CAPS eyebrow chrome, no `→` button arrows, no decorative `01/02/03` badges, no generic `rgba(0,0,0,.1)` SaaS card shadows, no browser `alert()`, no invented RCCM/IFU registration numbers).
- Preserve `DOSSIER COYA-20261126T155326Z-1-001.zip` and `site coya-20261126T155322Z-1-001.zip` intact at root; ignore `.superpowers/` in `.gitignore`.

## Review Focus

- **Offline / blocked IP API or unknown timezone currency mismatch:** Step 1 (`0 ms` timezone heuristic) and Step 2 (`1800 ms` IP lookup) must agree identically for Europe/Rest-of-World (`EUR`), Americas (`USD`), and CFA zone (`XOF`), catching network timeouts/errors silently without flicker — tested in `currency.test.ts`.
- **Manual currency override & corrupted `localStorage`:** Invalid JSON or stale product IDs in `localStorage['coya_cart']` must sanitize gracefully, and a manual currency choice (`coya_currency_manual`) must suppress IP overwrite on reload — tested in `currency.test.ts` and `cart.test.tsx`.
- **WhatsApp vs. Email validation & cart preservation:** Email checkout requires email + consent and clears the cart only on HTTP `ok`, preventing double-submit while loading; WhatsApp checkout requires delivery details + consent (not email) and preserves `coya_cart` until explicit user confirmation — tested in `checkout.test.tsx`.
- **Legacy `.html` URLs & legal route accessibility:** `/creme.html`, `/lait.html`, `/lotion.html` must redirect cleanly to `/produit/creme`, `/produit/lait`, `/produit/lotion`, and all three legal routes (`/mentions-legales`, `/confidentialite`, `/livraison-retours`) must render without dead links — tested in `routing-and-catalog.test.tsx`.
- **Swapped packaging images & weight accuracy:** `Crème 250 gr` must never show `50ml`, `Lait 350 gr` must never include `250 gr` label imagery, and `Crème` primary image must be the closed front jar (`site coya/mockup.png` -> `creme-front.png`) — pinned in `scripts/prepare-assets.ps1` and `routing-and-catalog.test.tsx`.

---

### Task 1: Project Scaffolding, Asset Extraction & Design Tokens

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tailwind.config.js`, `postcss.config.js`, `.gitignore`
- Create: `index.html`, `src/index.css`, `src/vite-env.d.ts`
- Create: `public/_redirects`, `public/.htaccess`, `vercel.json`
- Create: `scripts/prepare-assets.ps1`
- Create (generated): `src/assets/coya/*` (17 optimized image assets including cropped `lait-detail.png`)

**Interfaces:**
- Produces: runnable Vite + React + TypeScript + Tailwind + Vitest workspace, Google Fonts (`Alex Brush`, `Cormorant Garamond`, `DM Sans`) loaded in `index.html`, CSS variables and font utilities in `src/index.css`, and optimized asset files in `src/assets/coya/`.

- [ ] **Step 1: Initialize git repo (if absent), `.gitignore`, and project manifests**

Create `.gitignore` (ignoring `node_modules`, `dist`, `.superpowers`, `.DS_Store`), `package.json` (deps: `react`, `react-dom`, `react-router-dom`, `lucide-react`; devDeps: `vite`, `@vitejs/plugin-react`, `typescript`, `tailwindcss`, `postcss`, `autoprefixer`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, `@types/react`, `@types/react-dom`), `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tailwind.config.js` (registering `fontFamily: { script: ['"Alex Brush"', 'cursive'], display: ['"Cormorant Garamond"', 'Georgia', 'serif'], sans: ['"DM Sans"', 'system-ui', 'sans-serif'] }` and COYA color tokens), and `postcss.config.js`.

- [ ] **Step 2: Install npm dependencies**

Run: `npm install`
Expected: `node_modules/` created and exit code 0 without peer conflicts.

- [ ] **Step 3: Write `scripts/prepare-assets.ps1` and extract/optimize COYA assets from both root `.zip` archives**

Read directly from `DOSSIER COYA-20261126T155326Z-1-001.zip` and `site coya-20261126T155322Z-1-001.zip` into `src/assets/coya/` using `.NET System.IO.Compression` + `System.Drawing` (preserving PNG alpha for cutouts/logos, JPEG q=88 max `1200px` for opaque studio renders):
- `site coya/logo.png` -> `logo.png` (max 560px)
- `DOSSIER COYA/100 ml.png` -> `pattern-botanical.png` (max 900px, alpha preserved)
- `site coya/mockup.png` -> `creme-front.png` (max 1000px, closed front jar)
- `site coya/creme.png` -> `creme-open.png` (max 1000px, open floating jar)
- `DOSSIER COYA/3333333333.png` -> `creme-texture.jpg`
- `DOSSIER COYA/4444444.png` -> `creme-lid.jpg`
- `DOSSIER COYA/55555555555.png` -> `creme-duo.jpg`
- `DOSSIER COYA/22222222222222.png` -> `creme-stack.jpg`
- `DOSSIER COYA/La nature sur votre peau (2).png` -> `creme-label-back.jpg`
- `site coya/lait.png` -> `lait-duo.png` (max 1000px, alpha preserved)
- Cropped back bottle right half (`x: 48%..88%`, `y: 8%..92%`) of `site coya/lait.png` -> `lait-detail.png` (transparent detail emphasizing `350 gr` eco commitments)
- `site coya/lotion.png` -> `lotion-studio.png` (max 1000px, alpha preserved)
- `DOSSIER COYA/7777777777.png` -> `lotion-open.jpg`
- `DOSSIER COYA/8888888.png` -> `lotion-box.jpg`
- `DOSSIER COYA/100 ml (1).png` -> `lotion-label.jpg`
- `DOSSIER COYA/mockup.png` -> `campaign-banner.jpg` (max 1400px)
- `DOSSIER COYA/Free City Advertisement Billboard Mockup.png` -> `campaign-billboard.jpg` (max 1400px)

Run: `powershell -ExecutionPolicy Bypass -File scripts/prepare-assets.ps1`
Expected: All 17 files created under `src/assets/coya/`, each < 450 KB.

- [ ] **Step 4: Create `index.html`, `src/index.css`, `src/vite-env.d.ts`, and static host fallback configs**

Set `<html lang="fr">`, title `COYA — La nature sur votre peau | Soins naturels à l'huile de coco`, load Google Fonts (`Alex Brush`, `Cormorant Garamond:ital,wght@0,400;0,500;0,600;1,400`, `DM Sans:wght@400;500;600`), add `public/_redirects`, `public/.htaccess`, and `vercel.json` for SPA fallback, and configure CSS custom properties + `@media (prefers-reduced-motion: reduce)` in `src/index.css`.

- [ ] **Step 5: Verify Vite build & initial commit**

Run: `npx tsc --noEmit` (once `src/vite-env.d.ts` exists) and `git add -A && git commit -m "chore: scaffold COYA React Vite storefront and optimize brand assets"` (keeping both original `.zip` files untouched or untracked/preserved).

---

### Task 2: Product Catalog, Legal Content & Location-Based Currency Engine (TDD)

**Files:**
- Create: `src/data/products.ts`, `src/data/legal.ts`
- Create: `src/utils/currency.ts`
- Create: `src/context/CurrencyContext.tsx`
- Test: `src/__tests__/currency.test.ts`

**Interfaces:**
- Produces in `src/data/products.ts`: `export type ProductId = 'creme' | 'lait' | 'lotion'`, `export interface Product { id: ProductId; name: string; subtitle: string; volume: string; prices: Record<CurrencyCode, number>; tagline: string; shortDescription: string; ingredients: string[]; certificationNote: string; usage: string; ecoNotes: string[]; gallery: { src: string; alt: string }[]; hoverImage: string; route: string }`, `export const PRODUCTS: Product[]`, `export const RITUAL_STEPS`, `export function getProductById(id: string): Product | undefined`.
- Produces in `src/data/legal.ts`: `export const BRAND_CONTACT` (`companyName: 'COYA Beauty Co.'`, `address: '123, Rue des Tropiques, Cotonou, Bénin'`, `phoneDisplay: '+229 01 57 15 85 96'`, `whatsappNumber: '2290157158596'`, `website: 'www.coyabeauty.com'`, `orderEmail: 'junesmotivation@gmail.com'`), `export const DELIVERY_ZONES`, `export const LEGAL_SECTIONS`, `export const PRIVACY_SECTIONS`, `export const SHIPPING_RETURNS_SECTIONS`.
- Produces in `src/utils/currency.ts`: `export type CurrencyCode = 'XOF' | 'EUR' | 'USD'`, `export function detectTimezoneCurrency(tz?: string): CurrencyCode`, `export function mapCountryToCurrency(countryCode?: string): CurrencyCode`, `export function resolveInitialCurrency(storage?: { local: Storage; session: Storage }, timeZone?: string): { currency: CurrencyCode; source: 'manual' | 'session' | 'timezone'; countryLabel?: string }`, `export async function fetchGeoCurrency(fetchImpl?: typeof fetch): Promise<{ currency: CurrencyCode; countryCode: string; countryLabel?: string } | null>`, `export function formatPrice(amount: number, currency: CurrencyCode): string`.
- Produces in `src/context/CurrencyContext.tsx`: `CurrencyProvider`, `useCurrency()` returning `{ currency, source, countryLabel, setManualCurrency, formatProductPrice, formatAmount }`.

- [ ] **Step 1: Write failing tests in `src/__tests__/currency.test.ts`**

Test assertions:
- `detectTimezoneCurrency('Africa/Porto-Novo') === 'XOF'`, `detectTimezoneCurrency('Africa/Abidjan') === 'XOF'`
- `detectTimezoneCurrency('America/New_York') === 'USD'`
- `detectTimezoneCurrency('Europe/Paris') === 'EUR'`, `detectTimezoneCurrency('Africa/Lagos') === 'EUR'`, `detectTimezoneCurrency('UTC') === 'EUR'` (aligned identically with IP fallback)
- `mapCountryToCurrency('BJ') === 'XOF'`, `mapCountryToCurrency('SN') === 'XOF'`, `mapCountryToCurrency('US') === 'USD'`, `mapCountryToCurrency('FR') === 'EUR'`, `mapCountryToCurrency('NG') === 'EUR'`
- `formatPrice(19500, 'XOF')` matches `/19[\s\u202f\u00a0]500 FCFA/`, `formatPrice(29.9, 'EUR') === '29,90 €'`, `formatPrice(32.9, 'USD') === '$32.90'`
- `resolveInitialCurrency` prefers `localStorage['coya_currency_manual']` over `sessionStorage['coya_currency_geo']` and timezone; falls back cleanly if storage throws.
- `CurrencyProvider` does NOT call `fetchGeoCurrency` when `coya_currency_manual` is set; updates currency when `ipapi.co` returns `BJ` -> `XOF`, and falls back to `ipwho.is` if `ipapi.co` fails without throwing.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/__tests__/currency.test.ts`
Expected: FAIL because `src/utils/currency.ts` and `CurrencyContext.tsx` do not exist.

- [ ] **Step 3: Implement `src/data/products.ts`, `src/data/legal.ts`, `src/utils/currency.ts`, and `src/context/CurrencyContext.tsx`**

Ensure zero `50ml`, `200ml`, or `150ml` mistakes; ensure `lait` gallery contains only `lait-duo.png` and `lait-detail.png`; ensure `creme` primary image is `creme-front.png` and second angle is `creme-open.png`. Enforce `1800ms` `AbortController` timeout on IP lookups.

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run src/__tests__/currency.test.ts`
Expected: PASS (all cases green).

- [ ] **Step 5: Commit**

```bash
git add src/data src/utils/currency.ts src/context/CurrencyContext.tsx src/__tests__/currency.test.ts
git commit -m "feat: add COYA catalog, legal content, and location-based currency engine"
```

---

### Task 3: Persistent Cart State & Checkout Payload Utilities (TDD)

**Files:**
- Create: `src/context/CartContext.tsx`
- Create: `src/utils/checkout.ts`
- Test: `src/__tests__/cart.test.tsx`

**Interfaces:**
- Consumes: `PRODUCTS`, `getProductById`, `ProductId` from `src/data/products.ts`; `CurrencyCode`, `formatPrice` from `src/utils/currency.ts`; `BRAND_CONTACT` from `src/data/legal.ts`.
- Produces in `src/context/CartContext.tsx`: `CartProvider`, `useCart()` returning `{ items, detailedItems, totalCount, isDrawerOpen, openDrawer, closeDrawer, addItem, addRitualBundle, updateQuantity, removeItem, clearCart, getTotal }`.
- Produces in `src/utils/checkout.ts`: `export interface CheckoutFormData { name: string; phone: string; email: string; zone: string; cityAddress: string; consent: boolean }`, `export function generateOrderRef(now?: Date): string`, `export function validateCheckoutForm(data: CheckoutFormData, mode: 'email' | 'whatsapp'): Partial<Record<keyof CheckoutFormData, string>>`, `export function buildOrderSummaryText(params: { orderRef: string; form: CheckoutFormData; items: Array<{ name: string; volume: string; quantity: number; lineTotalFormatted: string }>; totalFormatted: string; currency: CurrencyCode }): string`, `export function buildWhatsAppOrderUrl(message: string): string`, `export async function submitEmailOrder(payload: { message: string }, fetchImpl?: typeof fetch): Promise<void>`.

- [ ] **Step 1: Write failing tests in `src/__tests__/cart.test.tsx`**

Test assertions:
- Hydrates `localStorage['coya_cart']` safely even if malformed JSON or unknown `id` (`"unknown"` filtered out, `quantity <= 0` filtered out).
- `addItem('creme', 2)` increments `totalCount` to `2` and persists to `localStorage`.
- `addRitualBundle()` adds 1 of each (`creme`, `lait`, `lotion`).
- `updateQuantity('creme', 0)` removes `'creme'`.
- `getTotal('XOF')` computes exact sum (`19500 * qtyCrème + 13000 * qtyLait + 16500 * qtyLotion`) and recalculates immediately on `EUR` / `USD`.
- `validateCheckoutForm(data, 'email')` requires `email` + `consent`, while `validateCheckoutForm(data, 'whatsapp')` allows blank `email` while still requiring `name`, `phone`, `zone`, `cityAddress`, and `consent: true`.
- `buildOrderSummaryText` includes `"Livraison : Gratuite (Bénin & Afrique de l'Ouest)"` and `"Paiement : À la livraison"`.
- `submitEmailOrder` sends `POST` to `https://codingmailer.onrender.com/send-email` with `to: "junesmotivation@gmail.com"` and `subject: "Nouvelle Commande - COYA"`, throwing a clean French error when `!response.ok`.

- [ ] **Step 2: Run tests to verify failure**

Run: `npx vitest run src/__tests__/cart.test.tsx`
Expected: FAIL (`CartContext.tsx` and `checkout.ts` missing).

- [ ] **Step 3: Implement `src/context/CartContext.tsx` and `src/utils/checkout.ts`**

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run src/__tests__/cart.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/context/CartContext.tsx src/utils/checkout.ts src/__tests__/cart.test.tsx
git commit -m "feat: add persistent CartContext and email/WhatsApp checkout utilities"
```

---

### Task 4: Global Storefront Shell — Navbar, Currency Selector, Cart Drawer, Checkout Modal & Footer (TDD)

**Files:**
- Create: `src/components/CurrencySelector.tsx`, `src/components/Navbar.tsx`, `src/components/CartDrawer.tsx`, `src/components/CheckoutModal.tsx`, `src/components/Footer.tsx`
- Test: `src/__tests__/checkout.test.tsx`

**Interfaces:**
- Consumes: `useCurrency()`, `useCart()`, `BRAND_CONTACT`, `DELIVERY_ZONES`, `validateCheckoutForm`, `generateOrderRef`, `buildOrderSummaryText`, `buildWhatsAppOrderUrl`, `submitEmailOrder`.
- Produces:
  - `Navbar`: fixed `72px` header with COYA transparent logo, 3 links (`Collection`, `Le Rituel`, `Engagements`), `CurrencySelector`, cart icon + live count badge, mobile menu drawer.
  - `CartDrawer`: accessible right slide-over (`role="dialog"`, `Escape` closes), item controls `-`/`+`/delete, line *"Livraison (Bénin & Afrique de l'Ouest) : Gratuite"*, total in active currency, button *"Finaliser la commande"* opening `CheckoutModal`.
  - `CheckoutModal`: accepts `{ isOpen: boolean; onClose: () => void }`; banner *"Livraison offerte au Bénin et en Afrique de l'Ouest — Paiement à la livraison"*; validated fields + clickable legal consent checkbox (`/confidentialite`, `/livraison-retours`); disabled double-submit state while email sending; receipt confirmation screen clearing cart; WhatsApp action opening `wa.me/2290157158596` and revealing inline confirmation prompt (*"J'ai envoyé sur WhatsApp (vider le panier)"* / *"Conserver mon panier"*) without prematurely wiping cart.
  - `Footer`: Cotonou address, `+229 01 57 15 85 96`, `www.coyabeauty.com`, collection links, legal links (`Mentions légales`, `Confidentialité`, `Livraison & Retours`), `CurrencySelector`.

- [ ] **Step 1: Write failing tests in `src/__tests__/checkout.test.tsx`**

Test assertions:
- Opening `CartDrawer`, adjusting quantity (`+` / `-`), removing item, and verifying free delivery label `"Gratuite"` and total updates.
- Switching currency in `CurrencySelector` updates drawer total immediately from `FCFA` to `EUR`.
- Submitting Email checkout without legal consent shows French validation error and does not call `fetch`.
- Submitting valid Email checkout calls `codingmailer` once (button disabled during pending promise), clears cart, and renders order reference + `"paiement à la livraison"` confirmation copy.
- Clicking *"Commander via WhatsApp"* without filling email (with valid name, phone, city/address, consent) opens `https://wa.me/2290157158596?text=...`, keeps `coya_cart` intact initially, and clears cart only when user clicks *"J'ai envoyé sur WhatsApp (vider le panier)"*.

- [ ] **Step 2: Run tests to verify failure**

Run: `npx vitest run src/__tests__/checkout.test.tsx`
Expected: FAIL.

- [ ] **Step 3: Implement `CurrencySelector.tsx`, `Navbar.tsx`, `CartDrawer.tsx`, `CheckoutModal.tsx`, `Footer.tsx`**

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run src/__tests__/checkout.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/CurrencySelector.tsx src/components/Navbar.tsx src/components/CartDrawer.tsx src/components/CheckoutModal.tsx src/components/Footer.tsx src/__tests__/checkout.test.tsx
git commit -m "feat: add storefront navigation, cart drawer, checkout modal, and footer"
```

---

### Task 5: Homepage Editorial Sections & Multi-Angle Product Pages

**Files:**
- Create: `src/components/HeroSection.tsx`, `src/components/ProductCollection.tsx`, `src/components/RitualSection.tsx`, `src/components/BrandStorySection.tsx`
- Create: `src/pages/HomePage.tsx`, `src/pages/ProductPage.tsx`

**Interfaces:**
- Consumes: `PRODUCTS`, `RITUAL_STEPS`, `getProductById`, `useCurrency`, `useCart`.
- Produces:
  - `HeroSection`: asymmetric editorial layout (`Alex Brush` script *"La nature sur votre peau"*, *Cormorant Garamond* headline, concise subtitle mentioning organic coconut care & free delivery across Benin/West Africa, primary terracotta CTA + secondary link to ritual, right-side floating `creme-open.png` over subtle low-opacity `pattern-botanical.png`).
  - `ProductCollection`: 3 pedestals (`#ECE8DF`) displaying each care (`creme-front.png`, `lait-duo.png`, `lotion-studio.png`) with quiet secondary-angle crossfade on hover (`creme-texture.jpg`, `lait-detail.png`, `lotion-open.jpg`), volume badge in emerald, price in active currency, *"Ajouter au panier"* + *"Découvrir le soin"*.
  - `RitualSection`: 3-step sequence (*Lotion 100 ml* -> *Lait 350 gr* -> *Crème 250 gr*) + button *"Ajouter le rituel complet (3 soins)"* displaying live combined total.
  - `BrandStorySection`: packaging eco-commitments (*emballage recyclable éco-conçu*, *pratiques agricoles responsables*, *réduction de l'empreinte carbone*, *certifié bio*, *100 % naturel*), Cotonou origin (`123, Rue des Tropiques`), and framed campaign visuals (`campaign-banner.jpg`, `campaign-billboard.jpg`).
  - `ProductPage`: multi-angle thumbnail switcher, volume & *"Certifié bio • Sans parabènes • Livraison offerte"* strip, active-currency price, quantity stepper + *"Ajouter au panier"*, full accurate ingredients & application instructions, and *"Compléter votre rituel"* cross-sell of the other two cares.

- [ ] **Step 1: Implement homepage editorial sections (`HeroSection.tsx`, `ProductCollection.tsx`, `RitualSection.tsx`, `BrandStorySection.tsx`)**

- [ ] **Step 2: Implement `HomePage.tsx` and `ProductPage.tsx`**

- [ ] **Step 3: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/HeroSection.tsx src/components/ProductCollection.tsx src/components/RitualSection.tsx src/components/BrandStorySection.tsx src/pages/HomePage.tsx src/pages/ProductPage.tsx
git commit -m "feat: implement editorial homepage and multi-angle product detail pages"
```

---

### Task 6: Legal Pages, App Routing, Integration Tests & Visual Verification

**Files:**
- Create: `src/pages/LegalPage.tsx`, `src/pages/PrivacyPage.tsx`, `src/pages/ShippingReturnsPage.tsx`
- Create: `src/App.tsx`, `src/main.tsx`
- Create: `src/__tests__/routing-and-catalog.test.tsx`

**Interfaces:**
- Consumes: all pages, contexts, `CartDrawer`, `CheckoutModal`, `Navbar`, `Footer`.
- Produces: complete routed application handling `/`, `/produit/:productId`, `/mentions-legales`, `/confidentialite`, `/livraison-retours`, redirects `/creme.html`, `/lait.html`, `/lotion.html`, and clean 404 fallback to home.

- [ ] **Step 1: Implement `LegalPage.tsx`, `PrivacyPage.tsx`, `ShippingReturnsPage.tsx`, `App.tsx`, and `main.tsx`**

- [ ] **Step 2: Write integration tests in `src/__tests__/routing-and-catalog.test.tsx`**

Test assertions:
- Visiting `/` renders *« La nature sur votre peau »*, all 3 exact product titles & weights (`250 gr`, `350 gr`, `100 ml`), and zero erroneous `50ml` / `200ml` / `150ml`.
- Visiting `/creme.html`, `/lait.html`, `/lotion.html` redirects cleanly to `/produit/creme`, `/produit/lait`, `/produit/lotion`.
- `/produit/lait` gallery contains `lait-duo.png` & `lait-detail.png` and never references `creme-label-back` (`250 gr`).
- Clicking footer links renders `/mentions-legales` (`COYA Beauty Co.`, `+229 01 57 15 85 96`), `/confidentialite`, and `/livraison-retours` (`gratuite`, `paiement à la livraison`, `7 jours`).

- [ ] **Step 3: Run full automated test suite and production Vite build**

Run: `npx vitest run && npm run build`
Expected: All test suites PASS and `dist/` builds cleanly with zero TypeScript or bundler errors.

- [ ] **Step 4: Verify live app in real browser (desktop & mobile viewports)**

Start `npx vite preview --port 4173`, inspect `/` (`FCFA` / `EUR` switcher, hero script rendering, hover gallery, cart drawer, checkout modal), `/produit/creme`, `/produit/lotion`, and `/mentions-legales` via headless/browser screenshot check or `browser` subagent, confirming zero console/network errors, zero broken images, and clean responsive layout. Stop preview & brainstorm companion servers before finishing.

- [ ] **Step 5: Final commit**

```bash
git add src/pages/LegalPage.tsx src/pages/PrivacyPage.tsx src/pages/ShippingReturnsPage.tsx src/App.tsx src/main.tsx src/__tests__/routing-and-catalog.test.tsx
git commit -m "feat: complete COYA e-commerce app with legal pages, redirects, and tests"
```

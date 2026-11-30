import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import storyAtelier from '../assets/coya/story-atelier.webp';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { DELIVERY_ZONES } from '../data/legal';
import {
  buildOrderSummaryText,
  buildWhatsAppOrderUrl,
  generateOrderRef,
  submitEmailOrder,
  validateCheckoutForm,
  type CheckoutFormData,
  type CheckoutValidationErrors,
} from '../utils/checkout';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  fetchImpl?: typeof fetch;
}

type ModalPhase = 'form' | 'submitting' | 'whatsapp-pending' | 'confirmed';

const INITIAL_FORM: CheckoutFormData = {
  name: '',
  phone: '',
  email: '',
  zone: DELIVERY_ZONES[0].label,
  cityAddress: '',
  consent: false,
};

export function CheckoutModal({ isOpen, onClose, fetchImpl }: CheckoutModalProps) {
  const { detailedItems, getTotal, clearCart } = useCart();
  const { currency, formatValue } = useCurrency();

  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [phase, setPhase] = useState<ModalPhase>('form');
  const [confirmedRef, setConfirmedRef] = useState<string>('');
  const [confirmedTotal, setConfirmedTotal] = useState<string>('');
  const [pendingWhatsAppUrl, setPendingWhatsAppUrl] = useState<string>('');
  const [popupBlocked, setPopupBlocked] = useState<boolean>(false);

  const resetTransientState = useCallback((clearForm: boolean) => {
    setPhase('form');
    setServerError(null);
    setErrors({});
    setPendingWhatsAppUrl('');
    setPopupBlocked(false);
    if (clearForm) {
      setForm(INITIAL_FORM);
      setConfirmedRef('');
      setConfirmedTotal('');
    }
  }, []);

  const handleCloseAndReset = useCallback(() => {
    if (phase === 'submitting') return;
    if (phase === 'confirmed') {
      resetTransientState(true);
    } else if (phase === 'whatsapp-pending') {
      resetTransientState(false);
    }
    onClose();
  }, [phase, onClose, resetTransientState]);

  useEffect(() => {
    if (!isOpen) {
      if (phase === 'confirmed') resetTransientState(true);
      else if (phase === 'whatsapp-pending') resetTransientState(false);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handleCloseAndReset();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, phase, handleCloseAndReset, resetTransientState]);

  if (!isOpen) return null;

  const totalFormatted = formatValue(getTotal(currency));

  const buildCurrentSummary = (orderRef: string) =>
    buildOrderSummaryText({
      orderRef,
      form,
      items: detailedItems.map(({ product, quantity }) => ({
        name: product.name,
        volume: product.volume,
        quantity,
        lineTotalFormatted: formatValue(product.prices[currency] * quantity),
      })),
      totalFormatted,
      currency,
    });

  const handleEmailSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (phase === 'submitting' || detailedItems.length === 0) return;

    const validation = validateCheckoutForm(form, 'email');
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setServerError(null);
    setPhase('submitting');

    const orderRef = generateOrderRef();
    const message = buildCurrentSummary(orderRef);

    try {
      await submitEmailOrder({ message }, fetchImpl);
      setConfirmedRef(orderRef);
      setConfirmedTotal(totalFormatted);
      clearCart();
      setPhase('confirmed');
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer la commande pour le moment. Essayez via WhatsApp.",
      );
      setPhase('form');
    }
  };

  const handleWhatsAppOrder = () => {
    if (phase === 'submitting' || detailedItems.length === 0) return;

    const validation = validateCheckoutForm(form, 'whatsapp');
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    setErrors({});
    setServerError(null);
    const orderRef = generateOrderRef();
    const message = buildCurrentSummary(orderRef);
    const waUrl = buildWhatsAppOrderUrl(message);

    setConfirmedRef(orderRef);
    setConfirmedTotal(totalFormatted);
    setPendingWhatsAppUrl(waUrl);

    const openedWindow = window.open(waUrl, '_blank', 'noopener,noreferrer');
    setPopupBlocked(!openedWindow);
    setPhase('whatsapp-pending');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <div
        className="fixed inset-0 bg-coya-espresso/55 backdrop-blur-[3px]"
        onClick={handleCloseAndReset}
        aria-hidden="true"
      />

      {/* Wellina split popup on desktop + full-bleed mobile bottom sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Finaliser votre commande COYA"
        className="relative z-10 grid max-h-[92dvh] w-full max-w-3xl grid-cols-1 overflow-hidden rounded-t-3xl border border-coya-hairline bg-coya-ivory shadow-2xl sm:rounded-3xl md:grid-cols-12"
      >
        {/* Left editorial panel (Wellina popup visual) */}
        <div className="relative hidden md:flex md:col-span-5 flex-col justify-between overflow-hidden bg-coya-espresso p-7 text-white">
          <img
            src={storyAtelier}
            alt="Soins naturels COYA à l’huile de coco"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-coya-espresso/75 via-coya-espresso/45 to-coya-espresso/85"
          />
          <div className="relative z-10">
            <p className="font-script text-3xl text-coya-cream-pill leading-none">
              La nature sur votre peau
            </p>
          </div>
          <div className="relative z-10 space-y-3">
            <h3 className="font-display text-3xl font-normal leading-tight text-white">
              Votre commande <em className="italic">préparée à Cotonou.</em>
            </h3>
            <p className="text-xs leading-relaxed text-white/85">
              Livraison offerte partout au Bénin et en Afrique de l’Ouest. Vous réglez uniquement à la remise de votre colis.
            </p>
          </div>
        </div>

        {/* Right form / confirmation column with sticky mobile sheet header */}
        <div className="md:col-span-7 max-h-[92dvh] overflow-y-auto overscroll-contain">
          <div className="sticky top-0 z-20 border-b border-coya-hairline bg-coya-ivory/95 px-5 pb-3.5 pt-2.5 backdrop-blur-md sm:px-8 sm:pt-6 sm:pb-4">
            <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-coya-hairline sm:hidden" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-script text-2xl text-coya-terracotta leading-none mb-1 md:hidden">
                  La nature sur votre peau
                </p>
                <h2 className="font-display text-3xl font-normal text-coya-espresso leading-tight">
                  Finaliser la commande
                </h2>
              </div>
              <button
                type="button"
                onClick={handleCloseAndReset}
                aria-label="Fermer la fenêtre de commande"
                className="rounded-full border border-coya-hairline/80 bg-white p-2 text-coya-espresso transition hover:bg-coya-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-5 sm:pb-8">

          {phase === 'confirmed' && (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-coya-emerald" strokeWidth={1.5} />
              <h3 className="font-display text-3xl font-normal text-coya-espresso">
                Commande enregistrée
              </h3>
              <p className="text-sm font-medium text-coya-terracotta">
                Référence : {confirmedRef} &bull; {confirmedTotal}
              </p>
              <p className="mx-auto max-w-sm text-sm leading-relaxed text-coya-muted">
                Merci pour votre confiance. Notre équipe à Cotonou vous contactera sous peu pour confirmer l’horaire de livraison gratuite. Le paiement s’effectuera directement à la livraison.
              </p>
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="mt-2 rounded-full bg-coya-espresso px-8 py-3 text-sm font-medium text-white transition hover:bg-coya-terracotta"
              >
                Continuer mes achats
              </button>
            </div>
          )}

          {phase === 'whatsapp-pending' && (
            <div className="py-6 space-y-5">
              <div className="rounded-2xl border border-coya-hairline bg-coya-stone p-5 space-y-3">
                <div className="flex items-center gap-2.5 text-coya-emerald font-medium text-sm">
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>
                    {popupBlocked
                      ? 'Ouverture automatique de la fenêtre bloquée'
                      : 'Votre message WhatsApp est prêt dans un nouvel onglet'}
                  </span>
                </div>
                <p className="text-sm text-coya-muted leading-relaxed">
                  Référence <strong>{confirmedRef}</strong> ({confirmedTotal}, livraison offerte et paiement à la livraison). Une fois votre message envoyé dans WhatsApp, confirmez ci-dessous pour vider votre panier.
                </p>
                <a
                  href={pendingWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-coya-emerald bg-white px-4 py-2 text-xs font-medium text-coya-emerald transition hover:bg-coya-emerald/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-emerald"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ouvrir WhatsApp</span>
                </a>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setPhase('confirmed');
                  }}
                  className="flex-1 rounded-full bg-coya-emerald px-5 py-3 text-sm font-medium text-white transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-emerald"
                >
                  J’ai envoyé sur WhatsApp (vider le panier)
                </button>
                <button
                  type="button"
                  onClick={() => resetTransientState(false)}
                  className="rounded-full border border-coya-hairline bg-white px-5 py-3 text-sm font-medium text-coya-espresso transition hover:border-coya-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta"
                >
                  Conserver mon panier
                </button>
              </div>
            </div>
          )}

          {(phase === 'form' || phase === 'submitting') && (
            <form onSubmit={handleEmailSubmit} noValidate className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 rounded-xl bg-coya-stone px-4 py-2.5 text-xs text-coya-espresso">
                <Truck className="h-4 w-4 text-coya-emerald shrink-0" aria-hidden="true" />
                <span>
                  Livraison offerte Afrique de l’Ouest &bull; <strong>Paiement à la livraison</strong>
                </span>
              </div>

              <div className="rounded-xl border border-coya-hairline bg-white px-4 py-3 text-xs space-y-1.5">
                {detailedItems.map(({ product, quantity }) => (
                  <div key={product.id} className="flex justify-between text-coya-espresso">
                    <span>
                      {product.name} ({product.volume}) &times; {quantity}
                    </span>
                    <span className="font-medium">
                      {formatValue(product.prices[currency] * quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-coya-hairline pt-2 font-semibold text-coya-espresso">
                  <span>Total (livraison gratuite)</span>
                  <span>{totalFormatted}</span>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-coya-espresso mb-1"
                >
                  Nom complet *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ex. Amina Mensah"
                  className="w-full rounded-xl border border-coya-hairline bg-coya-stone/70 px-3.5 py-2.5 text-base sm:text-sm text-coya-espresso focus:border-coya-terracotta focus:bg-white focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-coya-terracotta">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-medium text-coya-espresso mb-1"
                  >
                    Téléphone / WhatsApp *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+229 01 ..."
                    className="w-full rounded-xl border border-coya-hairline bg-coya-stone/70 px-3.5 py-2.5 text-base sm:text-sm text-coya-espresso focus:border-coya-terracotta focus:bg-white focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-coya-terracotta">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-medium text-coya-espresso mb-1"
                  >
                    Adresse e-mail
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="vous@exemple.com"
                    className="w-full rounded-xl border border-coya-hairline bg-coya-stone/70 px-3.5 py-2.5 text-base sm:text-sm text-coya-espresso focus:border-coya-terracotta focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-coya-terracotta">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-zone"
                  className="block text-xs font-medium text-coya-espresso mb-1"
                >
                  Zone de livraison *
                </label>
                <select
                  id="checkout-zone"
                  value={form.zone}
                  onChange={(e) => setForm({ ...form, zone: e.target.value })}
                  className="w-full rounded-xl border border-coya-hairline bg-coya-stone/70 px-3.5 py-2.5 text-base sm:text-sm text-coya-espresso focus:border-coya-terracotta focus:bg-white focus:outline-none"
                >
                  {DELIVERY_ZONES.map((z) => (
                    <option key={z.id} value={z.label}>
                      {z.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-[11px] font-medium text-coya-emerald">
                  {DELIVERY_ZONES.find((z) => z.label === form.zone)?.estimate}
                </p>
                {errors.zone && <p className="mt-1 text-xs text-coya-terracotta">{errors.zone}</p>}
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-coya-espresso mb-1"
                >
                  Ville, quartier et repères de livraison *
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={form.cityAddress}
                  onChange={(e) => setForm({ ...form, cityAddress: e.target.value })}
                  placeholder="Ex. Haie Vive, Cotonou — près de..."
                  className="w-full rounded-xl border border-coya-hairline bg-coya-stone/70 px-3.5 py-2 text-base sm:text-sm text-coya-espresso focus:border-coya-terracotta focus:bg-white focus:outline-none"
                />
                {errors.cityAddress && (
                  <p className="mt-1 text-xs text-coya-terracotta">{errors.cityAddress}</p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-xs text-coya-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 h-4 w-4 rounded border-coya-hairline text-coya-terracotta focus:ring-coya-terracotta"
                  />
                  <span>
                    J’accepte la{' '}
                    <Link
                      to="/confidentialite"
                      onClick={onClose}
                      className="underline text-coya-espresso hover:text-coya-terracotta"
                    >
                      politique de confidentialité
                    </Link>{' '}
                    et les conditions de{' '}
                    <Link
                      to="/livraison-retours"
                      onClick={onClose}
                      className="underline text-coya-espresso hover:text-coya-terracotta"
                    >
                      livraison &amp; retours
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p className="mt-1 text-xs text-coya-terracotta">{errors.consent}</p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="rounded-xl border border-coya-terracotta/40 bg-coya-terracotta/10 px-4 py-2.5 text-xs text-coya-terracotta"
                >
                  {serverError}
                </div>
              )}

              <div className="pt-2 space-y-2.5">
                <button
                  type="submit"
                  disabled={phase === 'submitting'}
                  className="w-full rounded-full bg-coya-terracotta px-6 py-3.5 text-sm font-medium text-white transition hover:bg-coya-terracotta-dark disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta focus-visible:ring-offset-2"
                >
                  {phase === 'submitting' ? 'Envoi de la commande...' : 'Confirmer ma commande'}
                </button>

                <button
                  type="button"
                  disabled={phase === 'submitting'}
                  onClick={handleWhatsAppOrder}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-coya-emerald/45 bg-white px-6 py-3 text-sm font-medium text-coya-emerald transition hover:bg-coya-emerald/5 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-emerald"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Commander via WhatsApp</span>
                </button>
              </div>

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-coya-muted pt-1">
                <ShieldCheck className="h-3.5 w-3.5 text-coya-emerald shrink-0" aria-hidden="true" />
                <span>Aucun paiement en ligne requis — vous réglez à la réception.</span>
              </p>
            </form>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}

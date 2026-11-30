import { BRAND_CONTACT } from '../data/legal';
import type { CurrencyCode } from './currency';

export interface CheckoutFormData {
  name: string;
  phone: string;
  email: string;
  zone: string;
  cityAddress: string;
  consent: boolean;
}

export type CheckoutValidationErrors = Partial<Record<keyof CheckoutFormData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function generateOrderRef(now = new Date()): string {
  const yy = String(now.getUTCFullYear()).slice(-2);
  const mm = String(now.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(now.getUTCDate()).padStart(2, '0');
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `COYA-${yy}${mm}${dd}-${suffix}`;
}

export function validateCheckoutForm(
  data: CheckoutFormData,
  mode: 'email' | 'whatsapp',
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Veuillez indiquer votre nom complet.';
  }

  const digits = data.phone.replace(/\D/g, '');
  if (digits.length < 6) {
    errors.phone = 'Veuillez saisir un numéro de téléphone ou WhatsApp valide.';
  }

  const trimmedEmail = data.email.trim();
  if (mode === 'email') {
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = 'Veuillez saisir une adresse e-mail valide.';
    }
  } else if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Veuillez saisir une adresse e-mail valide.';
  }

  if (!data.zone.trim()) {
    errors.zone = 'Veuillez sélectionner votre zone de livraison.';
  }

  if (!data.cityAddress.trim() || data.cityAddress.trim().length < 5) {
    errors.cityAddress = 'Veuillez préciser votre ville, quartier et repères de livraison.';
  }

  if (!data.consent) {
    errors.consent =
      'Veuillez accepter la politique de confidentialité et les conditions de livraison & retours.';
  }

  return errors;
}

export interface OrderSummaryLine {
  name: string;
  volume: string;
  quantity: number;
  lineTotalFormatted: string;
}

export function buildOrderSummaryText(params: {
  orderRef: string;
  form: CheckoutFormData;
  items: OrderSummaryLine[];
  totalFormatted: string;
  currency: CurrencyCode;
}): string {
  const { orderRef, form, items, totalFormatted, currency } = params;
  const itemLines = items
    .map((item) => `- ${item.name} (${item.volume}) × ${item.quantity} : ${item.lineTotalFormatted}`)
    .join('\n');

  return [
    `Nouvelle commande COYA — ${orderRef}`,
    '',
    `Client : ${form.name.trim()}`,
    `Téléphone / WhatsApp : ${form.phone.trim()}`,
    `E-mail : ${form.email.trim() || 'Non renseigné (commande WhatsApp)'}`,
    `Zone de livraison : ${form.zone}`,
    `Adresse : ${form.cityAddress.trim()}`,
    '',
    'Produits :',
    itemLines,
    '',
    'Livraison : Gratuite (Bénin & Afrique de l’Ouest)',
    'Paiement : À la livraison',
    `Total (${currency}) : ${totalFormatted}`,
  ].join('\n');
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export async function submitEmailOrder(
  payload: { message: string },
  fetchImpl: typeof fetch = fetch,
  timeoutMs = 15000,
): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetchImpl(BRAND_CONTACT.emailEndpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: BRAND_CONTACT.orderEmail,
        subject: 'Nouvelle Commande - COYA',
        message: payload.message,
      }),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error(
        "Le délai d'envoi par e-mail est dépassé. Vous pouvez finaliser directement via WhatsApp.",
      );
    }
    throw new Error(
      "Impossible de contacter le serveur de commande. Vous pouvez également finaliser via WhatsApp.",
    );
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    let errorMessage =
      "Erreur lors de l'envoi de votre commande. Vous pouvez également finaliser via WhatsApp.";
    try {
      const data = (await response.json()) as { message?: string };
      if (data && typeof data.message === 'string' && data.message.trim()) {
        errorMessage = data.message.trim();
      }
    } catch {
      // Ignore JSON parsing failure on non-JSON error body
    }
    throw new Error(errorMessage);
  }
}

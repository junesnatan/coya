export type CurrencyCode = 'XOF' | 'EUR' | 'USD';
export type CurrencySource = 'manual' | 'geo' | 'session' | 'timezone';

export interface CurrencyMeta {
  code: CurrencyCode;
  label: string;
  shortLabel: string;
}

export const CURRENCY_META: Record<CurrencyCode, CurrencyMeta> = {
  XOF: { code: 'XOF', label: 'Franc CFA (FCFA)', shortLabel: 'FCFA' },
  EUR: { code: 'EUR', label: 'Euro (€)', shortLabel: 'EUR €' },
  USD: { code: 'USD', label: 'Dollar US ($)', shortLabel: 'USD $' },
};

export const MANUAL_CURRENCY_KEY = 'coya_currency_manual';
export const SESSION_GEO_CURRENCY_KEY = 'coya_currency_geo';
export const SESSION_GEO_COUNTRY_KEY = 'coya_currency_country';

const VALID_CURRENCIES = new Set<CurrencyCode>(['XOF', 'EUR', 'USD']);

const CFA_TIMEZONES = new Set([
  'Africa/Porto-Novo',
  'Africa/Abidjan',
  'Africa/Dakar',
  'Africa/Lome',
  'Africa/Ouagadougou',
  'Africa/Bamako',
  'Africa/Niamey',
  'Africa/Bissau',
  'Africa/Douala',
  'Africa/Libreville',
  'Africa/Brazzaville',
  'Africa/Ndjamena',
  'Africa/Bangui',
  'Africa/Malabo',
]);

const CFA_COUNTRIES = new Set([
  'BJ',
  'CI',
  'SN',
  'TG',
  'BF',
  'ML',
  'NE',
  'GW',
  'CM',
  'GA',
  'CG',
  'TD',
  'CF',
  'GQ',
]);

const EUR_AMERICAS_TIMEZONES = new Set([
  'America/Guadeloupe',
  'America/Martinique',
  'America/Cayenne',
  'America/Miquelon',
  'America/Marigot',
  'America/St_Barthelemy',
  'America/Godthab',
  'America/Nuuk',
  'America/Danmarkshavn',
  'America/Scoresbysund',
  'America/Thule',
]);

const AMERICAS_COUNTRIES = new Set([
  'AG',
  'AI',
  'AR',
  'AW',
  'BB',
  'BM',
  'BO',
  'BQ',
  'BR',
  'BS',
  'BZ',
  'CA',
  'CL',
  'CO',
  'CR',
  'CU',
  'CW',
  'DM',
  'DO',
  'EC',
  'FK',
  'GD',
  'GT',
  'GY',
  'HN',
  'HT',
  'JM',
  'KN',
  'KY',
  'LC',
  'MS',
  'MX',
  'NI',
  'PA',
  'PE',
  'PR',
  'PY',
  'SR',
  'SV',
  'SX',
  'TC',
  'TT',
  'US',
  'UY',
  'VC',
  'VE',
  'VG',
  'VI',
]);

function isCurrencyCode(value: string | null | undefined): value is CurrencyCode {
  return Boolean(value && VALID_CURRENCIES.has(value as CurrencyCode));
}

export function detectTimezoneCurrency(tz?: string): CurrencyCode {
  let resolved = tz;
  if (!resolved) {
    try {
      resolved = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      return 'EUR';
    }
  }
  if (!resolved) return 'EUR';
  if (CFA_TIMEZONES.has(resolved)) return 'XOF';
  if (EUR_AMERICAS_TIMEZONES.has(resolved)) return 'EUR';
  if (resolved.startsWith('America/')) return 'USD';
  return 'EUR';
}

export function mapCountryToCurrency(countryCode?: string): CurrencyCode {
  const code = countryCode?.trim().toUpperCase();
  if (!code) return 'EUR';
  if (CFA_COUNTRIES.has(code)) return 'XOF';
  if (AMERICAS_COUNTRIES.has(code)) return 'USD';
  return 'EUR';
}

export function safeStorageGet(storage: Storage | undefined, key: string): string | null {
  if (!storage) return null;
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

export function safeStorageSet(storage: Storage | undefined, key: string, value: string): void {
  if (!storage) return;
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function resolveInitialCurrency(
  storage?: { local?: Storage; session?: Storage },
  timeZone?: string,
): { currency: CurrencyCode; source: 'manual' | 'session' | 'timezone'; countryLabel?: string } {
  const local = storage?.local ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  const session =
    storage?.session ?? (typeof window !== 'undefined' ? window.sessionStorage : undefined);

  const manual = safeStorageGet(local, MANUAL_CURRENCY_KEY);
  if (isCurrencyCode(manual)) {
    return { currency: manual, source: 'manual' };
  }

  const cachedGeo = safeStorageGet(session, SESSION_GEO_CURRENCY_KEY);
  if (isCurrencyCode(cachedGeo)) {
    const countryLabel = safeStorageGet(session, SESSION_GEO_COUNTRY_KEY) ?? undefined;
    return { currency: cachedGeo, source: 'session', countryLabel };
  }

  return { currency: detectTimezoneCurrency(timeZone), source: 'timezone' };
}

async function fetchJsonWithTimeout(
  url: string,
  fetchImpl: typeof fetch,
  timeoutMs: number,
): Promise<Record<string, unknown> | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(url, { signal: controller.signal });
    if (!response.ok) return null;
    const data = (await response.json()) as Record<string, unknown>;
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchGeoCurrency(
  fetchImpl: typeof fetch = fetch,
  timeoutMs = 1800,
): Promise<{ currency: CurrencyCode; countryCode: string; countryLabel?: string } | null> {
  const primary = await fetchJsonWithTimeout('https://ipapi.co/json/', fetchImpl, timeoutMs);
  if (primary && typeof primary.country_code === 'string' && primary.country_code.trim()) {
    const countryCode = primary.country_code.trim().toUpperCase();
    const countryLabel =
      typeof primary.country_name === 'string' && primary.country_name.trim()
        ? primary.country_name.trim()
        : undefined;
    return {
      currency: mapCountryToCurrency(countryCode),
      countryCode,
      countryLabel,
    };
  }

  const fallback = await fetchJsonWithTimeout('https://ipwho.is/', fetchImpl, timeoutMs);
  if (
    fallback &&
    fallback.success !== false &&
    typeof fallback.country_code === 'string' &&
    fallback.country_code.trim()
  ) {
    const countryCode = fallback.country_code.trim().toUpperCase();
    const countryLabel =
      typeof fallback.country === 'string' && fallback.country.trim()
        ? fallback.country.trim()
        : undefined;
    return {
      currency: mapCountryToCurrency(countryCode),
      countryCode,
      countryLabel,
    };
  }

  return null;
}

export function formatPrice(amount: number, currency: CurrencyCode): string {
  if (currency === 'XOF') {
    const formatted = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(
      Math.round(amount),
    );
    return `${formatted} FCFA`;
  }
  if (currency === 'EUR') {
    return `${amount.toFixed(2).replace('.', ',')} €`;
  }
  return `$${amount.toFixed(2)}`;
}

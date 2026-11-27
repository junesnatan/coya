import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  CURRENCY_META,
  MANUAL_CURRENCY_KEY,
  SESSION_GEO_COUNTRY_KEY,
  SESSION_GEO_CURRENCY_KEY,
  fetchGeoCurrency,
  formatPrice,
  resolveInitialCurrency,
  safeStorageSet,
  type CurrencyCode,
  type CurrencySource,
} from '../utils/currency';

interface CurrencyContextValue {
  currency: CurrencyCode;
  source: CurrencySource;
  countryLabel?: string;
  currencyShortLabel: string;
  setManualCurrency: (next: CurrencyCode) => void;
  formatAmount: (prices: Record<CurrencyCode, number>) => string;
  formatValue: (amount: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

interface CurrencyProviderProps {
  children: ReactNode;
  fetchImpl?: typeof fetch;
  initialTimeZone?: string;
}

export function CurrencyProvider({
  children,
  fetchImpl,
  initialTimeZone,
}: CurrencyProviderProps) {
  const initial = useMemo(
    () => resolveInitialCurrency(undefined, initialTimeZone),
    [initialTimeZone],
  );

  const [currency, setCurrency] = useState<CurrencyCode>(initial.currency);
  const [source, setSource] = useState<CurrencySource>(initial.source);
  const [countryLabel, setCountryLabel] = useState<string | undefined>(initial.countryLabel);
  const manualOverrideRef = useRef(initial.source === 'manual');

  useEffect(() => {
    if (initial.source !== 'timezone') return;
    let cancelled = false;

    const fetcher = fetchImpl ?? (typeof fetch !== 'undefined' ? fetch : undefined);
    if (!fetcher) return;

    fetchGeoCurrency(fetcher).then((geo) => {
      if (cancelled || manualOverrideRef.current || !geo) return;
      const session = typeof window !== 'undefined' ? window.sessionStorage : undefined;
      safeStorageSet(session, SESSION_GEO_CURRENCY_KEY, geo.currency);
      if (geo.countryLabel) {
        safeStorageSet(session, SESSION_GEO_COUNTRY_KEY, geo.countryLabel);
      }
      setCurrency(geo.currency);
      setSource('geo');
      setCountryLabel(geo.countryLabel);
    });

    return () => {
      cancelled = true;
    };
  }, [fetchImpl, initial.source]);

  const setManualCurrency = useCallback((next: CurrencyCode) => {
    manualOverrideRef.current = true;
    const local = typeof window !== 'undefined' ? window.localStorage : undefined;
    safeStorageSet(local, MANUAL_CURRENCY_KEY, next);
    setCurrency(next);
    setSource('manual');
    setCountryLabel(undefined);
  }, []);

  const formatAmount = useCallback(
    (prices: Record<CurrencyCode, number>) => formatPrice(prices[currency], currency),
    [currency],
  );

  const formatValue = useCallback(
    (amount: number) => formatPrice(amount, currency),
    [currency],
  );

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      source,
      countryLabel,
      currencyShortLabel: CURRENCY_META[currency].shortLabel,
      setManualCurrency,
      formatAmount,
      formatValue,
    }),
    [currency, source, countryLabel, setManualCurrency, formatAmount, formatValue],
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return ctx;
}

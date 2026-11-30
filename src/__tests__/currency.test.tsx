import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CurrencyProvider, useCurrency } from '../context/CurrencyContext';
import {
  detectTimezoneCurrency,
  formatPrice,
  mapCountryToCurrency,
  resolveInitialCurrency,
} from '../utils/currency';

function CurrencyHarness({ fetchFn }: { fetchFn?: typeof fetch }) {
  const { currency, source, countryLabel, setManualCurrency, formatAmount } = useCurrency();
  return (
    <div>
      <span data-testid="currency">{currency}</span>
      <span data-testid="source">{source}</span>
      <span data-testid="country">{countryLabel ?? ''}</span>
      <span data-testid="sample">{formatAmount({ XOF: 19500, EUR: 29.9, USD: 32.9 })}</span>
      <button onClick={() => setManualCurrency('USD')}>Switch USD</button>
      <button onClick={() => setManualCurrency('EUR')}>Switch EUR</button>
      <span data-testid="has-fetch">{String(Boolean(fetchFn))}</span>
    </div>
  );
}

describe('currency pure helpers', () => {
  it('maps WAEMU/CEMAC African timezones to XOF, Americas to USD, and Europe/other to EUR', () => {
    expect(detectTimezoneCurrency('Africa/Porto-Novo')).toBe('XOF');
    expect(detectTimezoneCurrency('Africa/Abidjan')).toBe('XOF');
    expect(detectTimezoneCurrency('Africa/Dakar')).toBe('XOF');
    expect(detectTimezoneCurrency('Africa/Douala')).toBe('XOF');
    expect(detectTimezoneCurrency('America/New_York')).toBe('USD');
    expect(detectTimezoneCurrency('America/Toronto')).toBe('USD');
    expect(detectTimezoneCurrency('America/Sao_Paulo')).toBe('USD');
    expect(detectTimezoneCurrency('America/Belize')).toBe('USD');
    expect(detectTimezoneCurrency('America/Guadeloupe')).toBe('EUR');
    expect(detectTimezoneCurrency('America/Martinique')).toBe('EUR');
    expect(detectTimezoneCurrency('America/Cayenne')).toBe('EUR');
    expect(detectTimezoneCurrency('Europe/Paris')).toBe('EUR');
    expect(detectTimezoneCurrency('Africa/Lagos')).toBe('EUR');
    expect(detectTimezoneCurrency('UTC')).toBe('EUR');
    expect(detectTimezoneCurrency(undefined)).toBe('EUR');
  });

  it('maps ISO country codes consistently with timezone fallback rules', () => {
    expect(mapCountryToCurrency('BJ')).toBe('XOF');
    expect(mapCountryToCurrency('bj')).toBe('XOF');
    expect(mapCountryToCurrency('CI')).toBe('XOF');
    expect(mapCountryToCurrency('CM')).toBe('XOF');
    expect(mapCountryToCurrency('US')).toBe('USD');
    expect(mapCountryToCurrency('CA')).toBe('USD');
    expect(mapCountryToCurrency('BR')).toBe('USD');
    expect(mapCountryToCurrency('BZ')).toBe('USD');
    expect(mapCountryToCurrency('SR')).toBe('USD');
    expect(mapCountryToCurrency('GY')).toBe('USD');
    expect(mapCountryToCurrency('GP')).toBe('EUR');
    expect(mapCountryToCurrency('MQ')).toBe('EUR');
    expect(mapCountryToCurrency('GF')).toBe('EUR');
    expect(mapCountryToCurrency('FR')).toBe('EUR');
    expect(mapCountryToCurrency('NG')).toBe('EUR');
    expect(mapCountryToCurrency('GH')).toBe('EUR');
    expect(mapCountryToCurrency('')).toBe('EUR');
    expect(mapCountryToCurrency(undefined)).toBe('EUR');
  });

  it('formats XOF, EUR, and USD cleanly for storefront display', () => {
    expect(formatPrice(19500, 'XOF')).toMatch(/^19[\s\u00a0\u202f]500 FCFA$/);
    expect(formatPrice(29.9, 'EUR')).toBe('29,90 €');
    expect(formatPrice(32.9, 'USD')).toBe('$32.90');
  });

  it('prioritizes manual override over session geo and timezone, and survives throwing storage', () => {
    localStorage.setItem('coya_currency_manual', 'USD');
    sessionStorage.setItem('coya_currency_geo', 'XOF');
    expect(resolveInitialCurrency(undefined, 'Africa/Porto-Novo')).toEqual({
      currency: 'USD',
      source: 'manual',
    });

    localStorage.clear();
    sessionStorage.setItem('coya_currency_geo', 'XOF');
    sessionStorage.setItem('coya_currency_country', 'Bénin');
    expect(resolveInitialCurrency(undefined, 'Europe/Paris')).toEqual({
      currency: 'XOF',
      source: 'session',
      countryLabel: 'Bénin',
    });

    const brokenStorage = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('SecurityError');
      },
    } as unknown as Storage;

    expect(
      resolveInitialCurrency({ local: brokenStorage, session: brokenStorage }, 'Africa/Porto-Novo'),
    ).toEqual({
      currency: 'XOF',
      source: 'timezone',
    });
  });
});

describe('CurrencyProvider geolocation lifecycle', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('skips IP geolocation when a manual currency is already stored', async () => {
    localStorage.setItem('coya_currency_manual', 'EUR');
    const fetchMock = vi.fn();

    render(
      <CurrencyProvider fetchImpl={fetchMock as unknown as typeof fetch}>
        <CurrencyHarness />
      </CurrencyProvider>,
    );

    expect(screen.getByTestId('currency')).toHaveTextContent('EUR');
    expect(screen.getByTestId('source')).toHaveTextContent('manual');
    expect(fetchMock).not.toHaveBeenCalled();

    await userEvent.click(screen.getByText('Switch USD'));
    expect(screen.getByTestId('currency')).toHaveTextContent('USD');
    expect(localStorage.getItem('coya_currency_manual')).toBe('USD');
  });

  it('updates currency to XOF when ipapi resolves Benin and caches in sessionStorage', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ country_code: 'BJ', country_name: 'Benin' }),
    });

    render(
      <CurrencyProvider fetchImpl={fetchMock as unknown as typeof fetch} initialTimeZone="Europe/Paris">
        <CurrencyHarness />
      </CurrencyProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('currency')).toHaveTextContent('XOF');
    });
    expect(screen.getByTestId('source')).toHaveTextContent('geo');
    expect(screen.getByTestId('country')).toHaveTextContent('Benin');
    expect(sessionStorage.getItem('coya_currency_geo')).toBe('XOF');
  });

  it('falls back to ipwho.is when primary IP API fails and handles double failure silently', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true, country_code: 'CI', country: "Côte d'Ivoire" }),
      });

    render(
      <CurrencyProvider fetchImpl={fetchMock as unknown as typeof fetch} initialTimeZone="Europe/Paris">
        <CurrencyHarness />
      </CurrencyProvider>,
    );

    await waitFor(() => {
      expect(screen.getByTestId('currency')).toHaveTextContent('XOF');
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('retains timezone fallback silently when all geolocation endpoints reject', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('Offline'));

    render(
      <CurrencyProvider fetchImpl={fetchMock as unknown as typeof fetch} initialTimeZone="America/New_York">
        <CurrencyHarness />
      </CurrencyProvider>,
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });
    expect(screen.getByTestId('currency')).toHaveTextContent('USD');
    expect(screen.getByTestId('source')).toHaveTextContent('timezone');
  });
});

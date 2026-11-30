import { Globe } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { CURRENCY_META, type CurrencyCode } from '../utils/currency';

interface CurrencySelectorProps {
  variant?: 'navbar' | 'footer';
  id?: string;
}

export function CurrencySelector({ variant = 'navbar', id = 'currency-select' }: CurrencySelectorProps) {
  const { currency, source, countryLabel, setManualCurrency } = useCurrency();

  const statusTitle =
    source === 'manual'
      ? 'Devise choisie manuellement'
      : countryLabel
        ? `Devise détectée : ${countryLabel}`
        : 'Devise détectée selon votre position';

  return (
    <div className="inline-flex items-center gap-1.5" title={statusTitle}>
      <Globe
        className={`h-3.5 w-3.5 shrink-0 ${
          variant === 'footer' ? 'text-coya-cream-pill' : 'text-coya-muted'
        }`}
        aria-hidden="true"
      />
      <select
        id={id}
        aria-label="Devise"
        value={currency}
        onChange={(e) => setManualCurrency(e.target.value as CurrencyCode)}
        className={
          variant === 'navbar'
            ? 'cursor-pointer rounded-full border border-coya-hairline bg-white/80 px-2.5 py-1 text-xs font-medium text-coya-espresso transition hover:border-coya-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta'
            : 'cursor-pointer rounded-full border border-coya-hairline bg-coya-ivory px-3 py-1.5 text-xs font-medium text-coya-espresso transition hover:border-coya-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-coya-terracotta'
        }
      >
        {(Object.keys(CURRENCY_META) as CurrencyCode[]).map((code) => (
          <option key={code} value={code}>
            {CURRENCY_META[code].shortLabel}
          </option>
        ))}
      </select>
    </div>
  );
}

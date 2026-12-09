import { useTranslation } from 'react-i18next';
import { QuoteCalculator } from '@/features/quote-calculator';

// B2B კალკულატორი - „თხელი“ გვერდი, მთელი ლოგიკა feature quote-calculator-შია
export default function CalculatorPage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-fg">{t('calculator.title')}</h1>
        <p className="mt-2 text-muted">{t('calculator.subtitle')}</p>
      </header>
      <QuoteCalculator />
    </section>
  );
}

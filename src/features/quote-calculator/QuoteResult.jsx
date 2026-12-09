import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/config/routes';
import { formatGel, formatNumber } from '@/utils/format';

// შედეგის პანელი: აჩვენებს calculateQuote()-ის მზა ციფრებს. ორივე თემაში მუქია, როგორც „ეკრანი“
export function QuoteResult({ quote, productId }) {
  const { t } = useTranslation();

  if (!quote) {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-line-strong p-8 text-center text-muted">
        {t('calculator.placeholder')}
      </div>
    );
  }

  const rows = [
    { label: t('calculator.area'), value: `${formatNumber(quote.area, 2)} ${t('units.sqm')}` },
    { label: t('calculator.filmCost'), value: formatGel(quote.filmCost) },
    {
      label: t('calculator.contentCost'),
      value: quote.contentCost ? formatGel(quote.contentCost) : '-',
    },
  ];

  return (
    <div className="space-y-6 rounded-2xl bg-surface-dark p-6 text-slate-300">
      <dl className="space-y-2 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-4">
            <dt>{row.label}</dt>
            <dd className="font-medium text-white">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-white/10 pt-4">
        <p className="text-sm">{t('calculator.budget')}</p>
        <p className="font-display text-4xl font-bold text-brand-300">{formatGel(quote.total)}</p>
      </div>

      <div className="rounded-xl bg-white/5 p-4 text-sm">
        <p className="mb-2 font-medium text-white">{t('calculator.energyTitle')}</p>
        <p>
          {t('calculator.energyText', {
            film: formatNumber(quote.energy.filmKwhPerYear),
            conventional: formatNumber(quote.energy.conventionalKwhPerYear),
          })}
        </p>
        <p className="mt-2 text-brand-300">
          {t('calculator.energySaving', {
            kwh: formatNumber(quote.energy.savedKwhPerYear),
            money: formatGel(quote.energy.savedGelPerYear),
          })}
        </p>
      </div>

      <Link
        to={`${ROUTES.CONSULTATION}?productId=${productId}&area=${quote.area.toFixed(2)}`}
        className="block rounded-lg bg-brand-500 px-4 py-3 text-center font-medium text-white hover:bg-brand-600"
      >
        {t('calculator.requestMeasurement')}
      </Link>

      <p className="text-xs text-slate-500">{t('calculator.disclaimer')}</p>
    </div>
  );
}

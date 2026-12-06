import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { formatGel, formatNumber } from '@/utils/format';

/**
 * Панель результата. Только показывает готовые цифры из calculateQuote().
 * @param {{ quote: ReturnType<import('../utils/calculateQuote').calculateQuote> | null,
 *           productId?: number }} props
 */
export function QuoteResult({ quote, productId }) {
  if (!quote) {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
        შეავსეთ ველები — შედეგი აქ გამოჩნდება
      </div>
    );
  }

  const rows = [
    { label: 'ფართობი', value: `${formatNumber(quote.area, 2)} მ²` },
    { label: 'ფირი (იმპორტი, მონტაჟი, ჩართვა)', value: formatGel(quote.filmCost) },
    { label: '3D კონტენტი', value: quote.contentCost ? formatGel(quote.contentCost) : '—' },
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
        <p className="text-sm">სავარაუდო ბიუჯეტი</p>
        <p className="font-display text-4xl font-bold text-brand-300">{formatGel(quote.total)}</p>
      </div>

      <div className="rounded-xl bg-white/5 p-4 text-sm">
        <p className="mb-2 font-medium text-white">⚡ ენერგოდაზოგვა წელიწადში</p>
        <p>
          ფირი მოიხმარს ≈ {formatNumber(quote.energy.filmKwhPerYear)} კვტ·სთ, ჩვეულებრივი LED ეკრანი
          — ≈ {formatNumber(quote.energy.conventionalKwhPerYear)} კვტ·სთ.
        </p>
        <p className="mt-2 text-brand-300">
          დაზოგვა: ≈ {formatNumber(quote.energy.savedKwhPerYear)} კვტ·სთ /{' '}
          {formatGel(quote.energy.savedGelPerYear)}
        </p>
      </div>

      <Link
        to={`${ROUTES.CONSULTATION}?productId=${productId}&area=${quote.area.toFixed(2)}`}
        className="block rounded-lg bg-brand-500 px-4 py-3 text-center font-medium text-white hover:bg-brand-600"
      >
        აზომვის მოთხოვნა
      </Link>

      <p className="text-xs text-slate-500">
        * გათვლა სავარაუდოა. ზუსტი ფასი განისაზღვრება ობიექტის აზომვის შემდეგ.
      </p>
    </div>
  );
}

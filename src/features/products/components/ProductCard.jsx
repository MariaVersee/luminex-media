import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { getSegmentName } from '@/config/segments';
import { formatGel } from '@/utils/format';

/**
 * Карточка одного продукта. Получает данные через props и только отображает их —
 * не знает ни про store, ни про сервер («глупый» / presentational компонент).
 *
 * @param {{ product: object }} props
 */
export function ProductCard({ product }) {
  const specs = [
    { label: 'გამჭვირვალობა', value: `${product.transparency}%` },
    { label: 'სიკაშკაშე', value: `${product.brightness} nits` },
    { label: 'სისქე', value: `${product.thickness} მმ` },
    { label: 'მოხმარება', value: `${product.powerConsumption} ვტ/მ²` },
  ];

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      {/* Пока фото нет — «LED-заглушка» с Pixel Pitch */}
      <div className="relative flex h-40 items-center justify-center bg-surface-dark">
        <span className="font-display text-4xl font-bold text-brand-300 drop-shadow-[0_0_12px_rgba(6,182,212,0.8)]">
          P{product.pixelPitch}
        </span>
        {product.isFeatured && (
          <span className="absolute top-3 left-3 rounded-full bg-brand-500 px-2 py-0.5 text-xs font-medium text-white">
            პოპულარული
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-slate-900">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-500">{product.description}</p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {specs.map((spec) => (
            <div key={spec.label}>
              <dt className="text-slate-400">{spec.label}</dt>
              <dd className="font-medium text-slate-800">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {product.segments.map((segmentId) => (
            <li
              key={segmentId}
              className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700"
            >
              {getSegmentName(segmentId)}
            </li>
          ))}
        </ul>

        {/* mt-auto прижимает цену к низу карточки — карточки в ряду выровнены */}
        <div className="mt-auto flex items-end justify-between pt-5">
          <p>
            <span className="font-display text-xl font-bold text-slate-900">
              {formatGel(product.pricePerSqm)}
            </span>
            <span className="text-sm text-slate-500"> / მ²</span>
          </p>
          <Link
            to={`${ROUTES.CALCULATOR}?productId=${product.id}`}
            className="text-sm font-medium text-brand-600 hover:underline"
          >
            გამოთვლა →
          </Link>
        </div>
      </div>
    </article>
  );
}

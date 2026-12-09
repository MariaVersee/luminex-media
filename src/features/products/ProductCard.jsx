import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ImageWithFallback } from '@/components/ui';
import { ROUTES } from '@/config/routes';
import { localized } from '@/utils/localized';
import { formatGel } from '@/utils/format';

// ერთი პროდუქტის ბარათი: მონაცემებს props-ით იღებს და მხოლოდ აჩვენებს
export function ProductCard({ product }) {
  const { t, i18n } = useTranslation();

  const specs = [
    { label: t('product.transparency'), value: `${product.transparency}%` },
    { label: t('product.brightness'), value: `${product.brightness} nits` },
    { label: t('product.thickness'), value: `${product.thickness} ${t('units.mm')}` },
    { label: t('product.power'), value: `${product.powerConsumption} ${t('units.wPerSqm')}` },
  ];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm transition hover:shadow-md">
      {/* ფოტო; თუ არ არის ან ვერ ჩაიტვირთა - მუქი LED-ბადე */}
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-surface-dark">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
          fallback={<div className="led-grid absolute inset-0 opacity-50" />}
        />
        {/* ქვედა დაბნელება, რომ P3.9 ნებისმიერ ფოტოზე იკითხებოდეს */}
        <div className="absolute inset-0 bg-linear-to-t from-surface-dark/90 via-surface-dark/20 to-transparent" />
        <span className="absolute bottom-3 left-4 font-display text-3xl font-bold text-brand-300 drop-shadow-[0_0_12px_rgba(6,182,212,0.8)]">
          P{product.pixelPitch}
        </span>
        {product.isFeatured && (
          <span className="absolute top-3 left-3 rounded-full bg-brand-500 px-2 py-0.5 text-xs font-medium text-white">
            {t('catalog.popular')}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-fg">{product.name}</h3>
        {/* აღწერა ინტერფეისის ენაზე (თარგმანის არქონისას - ქართულად) */}
        <p className="mt-2 line-clamp-2 text-sm text-muted">
          {localized(product.description, i18n.language)}
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {specs.map((spec) => (
            <div key={spec.label}>
              <dt className="text-subtle">{spec.label}</dt>
              <dd className="font-medium text-fg">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {product.segments.map((segmentId) => (
            <li
              key={segmentId}
              className="rounded-full bg-brand-50 px-2 py-0.5 text-xs text-brand-700"
            >
              {t(`segments.${segmentId}`)}
            </li>
          ))}
        </ul>

        {/* mt-auto ფასს ბარათის ძირში აჭერს - რიგში ბარათები სწორდება */}
        <div className="mt-auto flex items-end justify-between pt-5">
          <p>
            <span className="font-display text-xl font-bold text-fg">
              {formatGel(product.pricePerSqm)}
            </span>
            <span className="text-sm text-muted"> {t('common.perSqm')}</span>
          </p>
          <Link
            to={`${ROUTES.CALCULATOR}?productId=${product.id}`}
            className="text-sm font-medium text-brand-600 hover:underline"
          >
            {t('catalog.calculate')}
          </Link>
        </div>
      </div>
    </article>
  );
}

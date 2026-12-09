import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FaArrowRight,
  FaBagShopping,
  FaBuilding,
  FaBuildingColumns,
  FaCar,
  FaStore,
} from 'react-icons/fa6';
import { ROUTES } from '@/config/routes';
import { SEGMENTS } from '@/config/segments';
import { useProductsStore } from '@/features/products';

const SEGMENT_ICONS = {
  mall: FaStore,
  retail: FaBagShopping,
  auto: FaCar,
  bank: FaBuildingColumns,
  office: FaBuilding,
};

// B2B სეგმენტები. დაწკაპებისას კატალოგში ვსვამთ ფილტრს და გადავდივართ კატალოგზე
export function SegmentsSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const resetFilters = useProductsStore((state) => state.resetFilters);
  const setFilter = useProductsStore((state) => state.setFilter);

  const openSegment = (segmentId) => {
    resetFilters();
    setFilter('segment', segmentId);
    navigate(ROUTES.CATALOG);
  };

  return (
    <section>
      <h2 className="font-display text-2xl font-bold text-fg sm:text-3xl">
        {t('home.segmentsTitle')}
      </h2>
      <p className="mt-2 text-muted">{t('home.segmentsSubtitle')}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {SEGMENTS.map((segmentId) => {
          const Icon = SEGMENT_ICONS[segmentId];
          return (
            <button
              key={segmentId}
              type="button"
              onClick={() => openSegment(segmentId)}
              className="group flex flex-col items-start rounded-2xl border border-line bg-surface p-5 text-left transition hover:border-brand-500 hover:shadow-md"
            >
              <Icon className="text-2xl text-brand-500" aria-hidden="true" />
              <span className="mt-4 font-semibold text-fg">{t(`segments.${segmentId}`)}</span>
              <span className="mt-3 flex items-center gap-1 text-sm text-brand-600">
                {t('home.segmentsCta')}
                <FaArrowRight
                  className="text-xs transition group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

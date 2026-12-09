import { useTranslation } from 'react-i18next';
import { Select } from '@/components/ui';
import { SEGMENTS } from '@/config/segments';
import { PIXEL_PITCH_OPTIONS, TRANSPARENCY_OPTIONS } from './constants';
import { useProductsStore } from './useProductsStore';

const chipClass = (isActive) =>
  `rounded-full border px-4 py-1.5 text-sm transition ${
    isActive
      ? 'border-brand-500 bg-brand-500 text-white'
      : 'border-line-strong text-muted hover:border-brand-500'
  }`;

// ფილტრების პანელი: ფილტრებს პირდაპირ store-ში ცვლის, ProductGrid ცვლილებას თავად ხედავს
export function ProductFilters() {
  const { t } = useTranslation();
  const filters = useProductsStore((state) => state.filters);
  const setFilter = useProductsStore((state) => state.setFilter);
  const resetFilters = useProductsStore((state) => state.resetFilters);

  return (
    <div className="space-y-5 rounded-2xl border border-line bg-surface p-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-fg-soft">Pixel Pitch</legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={chipClass(filters.pixelPitch === 'all')}
            onClick={() => setFilter('pixelPitch', 'all')}
          >
            {t('common.all')}
          </button>
          {PIXEL_PITCH_OPTIONS.map((pitch) => (
            <button
              key={pitch}
              type="button"
              className={chipClass(filters.pixelPitch === pitch)}
              onClick={() => setFilter('pixelPitch', pitch)}
            >
              P{pitch}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-fg-soft">
            {t('catalog.segment')}
          </span>
          <Select
            className="text-sm"
            value={filters.segment}
            onChange={(event) => setFilter('segment', event.target.value)}
          >
            <option value="all">{t('catalog.allSegments')}</option>
            {SEGMENTS.map((segmentId) => (
              <option key={segmentId} value={segmentId}>
                {t(`segments.${segmentId}`)}
              </option>
            ))}
          </Select>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-fg-soft">
            {t('catalog.transparency')}
          </span>
          <Select
            className="text-sm"
            value={filters.minTransparency}
            // <select>-ის value ყოველთვის სტრიქონია → რიცხვად ვაქცევთ
            onChange={(event) => setFilter('minTransparency', Number(event.target.value))}
          >
            {TRANSPARENCY_OPTIONS.map((value) => (
              <option key={value} value={value}>
                {value === 0
                  ? t('catalog.anyTransparency')
                  : t('catalog.minTransparency', { value })}
              </option>
            ))}
          </Select>
        </label>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="text-sm text-muted hover:text-brand-600"
      >
        {t('catalog.resetFilters')}
      </button>
    </div>
  );
}

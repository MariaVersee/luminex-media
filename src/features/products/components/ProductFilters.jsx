import { SEGMENTS } from '@/config/segments';
import { PIXEL_PITCH_OPTIONS, TRANSPARENCY_OPTIONS } from '../constants';
import { useProductsStore } from '../store/useProductsStore';

const chipClass = (isActive) =>
  `rounded-full border px-4 py-1.5 text-sm transition ${
    isActive
      ? 'border-brand-500 bg-brand-500 text-white'
      : 'border-slate-300 text-slate-600 hover:border-brand-500'
  }`;

const selectClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none';

/**
 * Панель фильтров. Читает и меняет фильтры напрямую в store —
 * поэтому ProductGrid узнаёт об изменениях сам, без передачи props.
 */
export function ProductFilters() {
  const filters = useProductsStore((state) => state.filters);
  const setFilter = useProductsStore((state) => state.setFilter);
  const resetFilters = useProductsStore((state) => state.resetFilters);

  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-700">Pixel Pitch</legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={chipClass(filters.pixelPitch === 'all')}
            onClick={() => setFilter('pixelPitch', 'all')}
          >
            ყველა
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
          <span className="mb-1 block text-sm font-medium text-slate-700">სეგმენტი</span>
          <select
            className={selectClass}
            value={filters.segment}
            onChange={(event) => setFilter('segment', event.target.value)}
          >
            <option value="all">ყველა სეგმენტი</option>
            {SEGMENTS.map((segment) => (
              <option key={segment.id} value={segment.id}>
                {segment.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">გამჭვირვალობა</span>
          <select
            className={selectClass}
            value={filters.minTransparency}
            // value из <select> всегда строка → превращаем в число
            onChange={(event) => setFilter('minTransparency', Number(event.target.value))}
          >
            {TRANSPARENCY_OPTIONS.map((value) => (
              <option key={value} value={value}>
                {value === 0 ? 'ნებისმიერი' : `${value}% და მეტი`}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="text-sm text-slate-500 hover:text-brand-600"
      >
        ფილტრების გასუფთავება
      </button>
    </div>
  );
}

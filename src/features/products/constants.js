/** Варианты Pixel Pitch, которые продаёт компания (мм между пикселями) */
export const PIXEL_PITCH_OPTIONS = [3.9, 6, 8, 10];

/** Минимальная прозрачность для фильтра (0 = без ограничения) */
export const TRANSPARENCY_OPTIONS = [0, 75, 80, 85];

/** Начальное состояние фильтров каталога */
export const INITIAL_FILTERS = {
  pixelPitch: 'all',
  segment: 'all',
  minTransparency: 0,
};

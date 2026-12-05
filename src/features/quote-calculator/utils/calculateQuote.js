import { PRICING } from '@/config/pricing';

/**
 * Весь расчёт — одна чистая функция без React.
 * Вход: размеры, выбранная плёнка и опции. Выход: все цифры для экрана.
 *
 * @param {object} params
 * @param {number} params.width            ширина витрины, м
 * @param {number} params.height           высота витрины, м
 * @param {{ pricePerSqm: number, powerConsumption: number }} params.product
 * @param {boolean} params.include3dContent нужен ли 3D-контент
 * @param {number} params.videosCount      сколько роликов
 * @param {number} params.hoursPerDay      сколько часов в день работает экран
 */
export function calculateQuote({
  width,
  height,
  product,
  include3dContent,
  videosCount,
  hoursPerDay,
}) {
  const area = width * height;

  // Цена за м² уже включает импорт, монтаж и подключение
  const filmCost = area * product.pricePerSqm;
  const contentCost = include3dContent ? videosCount * PRICING.CONTENT_3D_PRICE_PER_VIDEO : 0;
  const total = filmCost + contentCost;

  // Энергия: Вт/м² × м² × часы × 365 дней ÷ 1000 = кВт·ч в год
  const filmKwhPerYear = (product.powerConsumption * area * hoursPerDay * 365) / 1000;
  // Плёнка тратит на 45% меньше → обычный экран тратил бы film / (1 − 0.45)
  const conventionalKwhPerYear = filmKwhPerYear / (1 - PRICING.ENERGY_SAVING_RATE);
  const savedKwhPerYear = conventionalKwhPerYear - filmKwhPerYear;

  return {
    area,
    filmCost,
    contentCost,
    total,
    energy: {
      filmKwhPerYear,
      conventionalKwhPerYear,
      savedKwhPerYear,
      savedGelPerYear: savedKwhPerYear * PRICING.ELECTRICITY_TARIFF,
    },
  };
}

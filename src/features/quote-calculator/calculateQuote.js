import { PRICING } from '@/config/pricing';

/**
 * მთელი გაანგარიშება - ერთი სუფთა ფუნქცია React-ის გარეშე.
 * width/height - მ, product - არჩეული ფირი, hoursPerDay - ეკრანის მუშაობის საათები დღეში.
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

  // მ²-ის ფასი უკვე მოიცავს იმპორტს, მონტაჟს და ჩართვას
  const filmCost = area * product.pricePerSqm;
  const contentCost = include3dContent ? videosCount * PRICING.CONTENT_3D_PRICE_PER_VIDEO : 0;
  const total = filmCost + contentCost;

  // ენერგია: ვტ/მ² × მ² × საათები × 365 დღე ÷ 1000 = კვტ·სთ წელიწადში
  const filmKwhPerYear = (product.powerConsumption * area * hoursPerDay * 365) / 1000;
  // ფირი 45%-ით ნაკლებს ხარჯავს → ჩვეულებრივი ეკრანი დახარჯავდა film / (1 − 0.45)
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

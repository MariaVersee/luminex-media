/**
 * Чистая (pure) функция: получает список и фильтры, возвращает новый список.
 * Ничего не меняет снаружи, не зависит от React — поэтому её легко
 * понять, переиспользовать и протестировать отдельно.
 *
 * @param {Array<object>} products
 * @param {{ pixelPitch: number|'all', segment: string, minTransparency: number }} filters
 */
export function filterProducts(products, { pixelPitch, segment, minTransparency }) {
  return products.filter(
    (product) =>
      (pixelPitch === 'all' || product.pixelPitch === pixelPitch) &&
      (segment === 'all' || product.segments.includes(segment)) &&
      product.transparency >= minTransparency,
  );
}

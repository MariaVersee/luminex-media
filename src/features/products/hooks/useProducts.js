import { useEffect, useMemo } from 'react';
import { useProductsStore } from '../store/useProductsStore';
import { filterProducts } from '../utils/filterProducts';

/**
 * Хук-«мост» между store и компонентами:
 * загружает продукты при первом рендере и отдаёт уже отфильтрованный список.
 *
 * Почему фильтруем в useMemo, а не в селекторе Zustand?
 * filter() каждый раз создаёт НОВЫЙ массив. Если вернуть его из селектора,
 * Zustand решит, что данные изменились, и компонент будет перерисовываться
 * бесконечно. useMemo пересчитывает список только когда меняются products или filters.
 */
export function useProducts() {
  const products = useProductsStore((state) => state.products);
  const filters = useProductsStore((state) => state.filters);
  const isLoading = useProductsStore((state) => state.isLoading);
  const error = useProductsStore((state) => state.error);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => filterProducts(products, filters), [products, filters]);

  return {
    products: filteredProducts,
    totalCount: products.length,
    isLoading,
    error,
    refetch: fetchProducts,
  };
}

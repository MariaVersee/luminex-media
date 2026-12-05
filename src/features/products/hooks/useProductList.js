import { useEffect } from 'react';
import { useProductsStore } from '../store/useProductsStore';

/**
 * Полный список продуктов (без фильтров каталога) — для <select> в калькуляторе
 * и форме заявки. Загружает данные, только если их ещё нет в store:
 * если пользователь пришёл из каталога, повторного запроса не будет.
 */
export function useProductList() {
  const products = useProductsStore((state) => state.products);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    if (products.length === 0) fetchProducts();
  }, [products.length, fetchProducts]);

  return products;
}

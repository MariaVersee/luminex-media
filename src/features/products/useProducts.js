import { useEffect } from 'react';
import { useProductsStore } from './useProductsStore';

// კატალოგის ფილტრები: pixelPitch, სეგმენტი და მინიმალური გამჭვირვალობა
function filterProducts(products, { pixelPitch, segment, minTransparency }) {
  return products.filter(
    (product) =>
      (pixelPitch === 'all' || product.pixelPitch === pixelPitch) &&
      (segment === 'all' || product.segments.includes(segment)) &&
      product.transparency >= minTransparency,
  );
}

/**
 * კატალოგისთვის: პირველ რენდერზე ტვირთავს პროდუქტებს და აბრუნებს გაფილტრულ სიას.
 * ვფილტრავთ აქ და არა Zustand-ის სელექტორში: filter() ყოველ ჯერზე ახალ მასივს ქმნის,
 * სელექტორიდან დაბრუნებული კი კომპონენტს უსასრულოდ გადახატავდა.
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

  return {
    products: filterProducts(products, filters),
    totalCount: products.length,
    isLoading,
    error,
    refetch: fetchProducts,
  };
}

/**
 * სრული სია ფილტრების გარეშე - კალკულატორისა და განაცხადის <select>-ისთვის.
 * ტვირთავს მხოლოდ მაშინ, თუ store-ში ჯერ არაფერია.
 */
export function useProductList() {
  const products = useProductsStore((state) => state.products);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    if (products.length === 0) fetchProducts();
  }, [products.length, fetchProducts]);

  return products;
}

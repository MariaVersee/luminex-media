import { useProducts } from '../hooks/useProducts';
import { useProductsStore } from '../store/useProductsStore';
import { ProductCard } from './ProductCard';

/**
 * Сетка продуктов. Отвечает за 4 состояния экрана:
 * загрузка → ошибка → пустой результат → список.
 * Хороший UI всегда показывает пользователю, что происходит.
 */
export function ProductGrid() {
  const { products, totalCount, isLoading, error, refetch } = useProducts();
  const resetFilters = useProductsStore((state) => state.resetFilters);

  if (isLoading && totalCount === 0) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-96 animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
        <p className="text-red-700">{error}</p>
        <button
          type="button"
          onClick={refetch}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          თავიდან ცდა
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center">
        <p className="text-slate-600">ამ ფილტრებით პროდუქტი ვერ მოიძებნა.</p>
        <button
          type="button"
          onClick={resetFilters}
          className="mt-3 text-brand-600 hover:underline"
        >
          ფილტრების გასუფთავება
        </button>
      </div>
    );
  }

  // Один корневой <div>, а не Fragment (<>): на странице ProductGrid — ячейка CSS-grid,
  // и два соседних элемента попали бы в разные ячейки
  return (
    <div>
      <p className="mb-4 text-sm text-slate-500">
        ნაპოვნია {products.length} / {totalCount}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

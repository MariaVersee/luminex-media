import { useTranslation } from 'react-i18next';
import { useProducts } from './useProducts';
import { useProductsStore } from './useProductsStore';
import { ProductCard } from './ProductCard';

// პროდუქტების ბადე. 4 მდგომარეობა: ჩატვირთვა → შეცდომა → ცარიელი შედეგი → სია
export function ProductGrid() {
  const { t } = useTranslation();
  const { products, totalCount, isLoading, error, refetch } = useProducts();
  const resetFilters = useProductsStore((state) => state.resetFilters);

  if (isLoading && totalCount === 0) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-96 animate-pulse rounded-2xl bg-surface-sunken" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/30 dark:bg-red-500/10">
        {/* error - თარგმანის გასაღები apiClient-იდან (მაგ. errors.network) */}
        <p className="text-red-700 dark:text-red-300">{t(error)}</p>
        <button
          type="button"
          onClick={refetch}
          className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
        >
          {t('common.retry')}
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line-strong p-10 text-center">
        <p className="text-muted">{t('catalog.empty')}</p>
        <button
          type="button"
          onClick={resetFilters}
          className="mt-3 text-brand-600 hover:underline"
        >
          {t('catalog.resetFilters')}
        </button>
      </div>
    );
  }

  // ერთი <div> და არა Fragment: გვერდზე ProductGrid CSS-grid-ის ერთი უჯრაა
  return (
    <div>
      <p className="mb-4 text-sm text-muted">
        {t('catalog.found', { count: products.length, total: totalCount })}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

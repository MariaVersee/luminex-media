import { useTranslation } from 'react-i18next';
import { ProductFilters, ProductGrid } from '@/features/products';

// LED-ფირების კატალოგი - „თხელი“ გვერდი, აწყობს ბლოკებს feature products-იდან
export default function CatalogPage() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-fg">{t('catalog.title')}</h1>
        <p className="mt-2 text-muted">{t('catalog.subtitle')}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <ProductFilters />
        </aside>
        <ProductGrid />
      </div>
    </section>
  );
}

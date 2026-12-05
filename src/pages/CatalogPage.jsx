import { ProductFilters, ProductGrid } from '@/features/products';

/**
 * Каталог LED-плёнок. «Тонкая» страница: только собирает блоки из feature products.
 */
export default function CatalogPage() {
  return (
    <section>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">კატალოგი</h1>
        <p className="mt-2 text-slate-500">
          გამჭვირვალე LED ფირები P3.9-დან P10-მდე — აირჩიეთ თქვენი ვიტრინისთვის
        </p>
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

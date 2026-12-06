import { Link } from 'react-router-dom';

/**
 * 404: показывается для любого несуществующего адреса.
 * Link, а не <a href>: переход без перезагрузки страницы (SPA).
 * Работает только внутри роутера.
 */
export default function NotFoundPage() {
  return (
    <section className="py-20 text-center">
      <p className="font-display text-6xl font-bold text-brand-500">404</p>
      <h1 className="mt-4 text-2xl font-semibold text-slate-900">გვერდი ვერ მოიძებნა</h1>
      <Link to="/" className="mt-6 inline-block text-brand-600 hover:underline">
        ← მთავარზე დაბრუნება
      </Link>
    </section>
  );
}

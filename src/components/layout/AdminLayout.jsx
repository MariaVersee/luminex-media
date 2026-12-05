import { Link, NavLink, Outlet } from 'react-router-dom';
import { ROUTES } from '@/config/routes';

const ADMIN_NAV = [
  { to: ROUTES.ADMIN, label: 'Dashboard', end: true }, // end: иначе /admin активен на всех /admin/*
  { to: ROUTES.ADMIN_REQUESTS, label: 'განაცხადები' },
  { to: ROUTES.ADMIN_PRODUCTS, label: 'პროდუქტები' },
  { to: ROUTES.ADMIN_CASES, label: 'ქეისები' },
];

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 ${
    isActive ? 'bg-brand-500 text-white' : 'text-slate-300 hover:bg-white/10'
  }`;

/**
 * «Рамка» админ-панели: тёмное боковое меню + область контента.
 * На мобильных меню уходит наверх (flex-col), на md+ — слева (md:flex-row).
 */
export function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col bg-surface-dark p-4 md:w-60">
        <p className="mb-6 text-lg font-bold text-white">Luminex Admin</p>
        <nav className="space-y-1">
          {ADMIN_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link to={ROUTES.HOME} className="mt-6 text-sm text-slate-400 hover:text-white md:mt-auto">
          ← საიტზე დაბრუნება
        </Link>
      </aside>

      <main className="flex-1 bg-slate-50 p-6">
        <Outlet />
      </main>
    </div>
  );
}

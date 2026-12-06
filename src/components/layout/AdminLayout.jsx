import { Link, NavLink, Outlet } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '@/features/auth';

const ADMIN_NAV = [
  { to: ROUTES.ADMIN, label: 'Dashboard', end: true }, // end: иначе /admin активен на всех /admin/*
  { to: ROUTES.ADMIN_REQUESTS, label: 'განაცხადები' },
  { to: ROUTES.ADMIN_PRODUCTS, label: 'პროდუქტები' },
  { to: ROUTES.ADMIN_CASES, label: 'ქეისები' },
];

const ROLE_LABELS = { admin: 'ადმინისტრატორი', manager: 'მენეჯერი' };

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 ${
    isActive ? 'bg-brand-500 text-white' : 'text-slate-300 hover:bg-white/10'
  }`;

/**
 * «Рамка» админ-панели: тёмное боковое меню + область контента.
 * На мобильных меню уходит наверх (flex-col), на md+ — слева (md:flex-row).
 *
 * Layout-ы — это «оболочка» приложения, такой же уровень, как страницы,
 * поэтому им можно использовать feature-ы (здесь — auth).
 */
export function AdminLayout() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  // После logout() user станет null, и ProtectedRoute сам отправит на /login —
  // отдельный navigate не нужен. Стандартное поведение админ-панелей.
  const handleLogout = () => logout();

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="flex flex-col bg-surface-dark p-4 md:w-60">
        <p className="mb-6 font-display text-lg font-bold text-white">Luminex Admin</p>
        <nav className="space-y-1">
          {ADMIN_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-4 md:mt-auto">
          <div>
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-slate-400">{ROLE_LABELS[user?.role] ?? user?.role}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="text-sm text-slate-400 hover:text-white"
          >
            გასვლა
          </button>
          <Link to={ROUTES.HOME} className="block text-sm text-slate-400 hover:text-white">
            ← საიტზე დაბრუნება
          </Link>
        </div>
      </aside>

      <main className="flex-1 bg-slate-50 p-6">
        <Outlet />
      </main>
    </div>
  );
}

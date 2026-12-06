import { Link, NavLink } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '@/features/auth';

// Меню описано данными, а не вёрсткой: чтобы добавить пункт, достаточно добавить объект
const NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'მთავარი' },
  { to: ROUTES.CATALOG, label: 'კატალოგი' },
  { to: ROUTES.CALCULATOR, label: 'კალკულატორი' },
  { to: ROUTES.CONSULTATION, label: 'კონსულტაცია' },
];

/**
 * NavLink передаёт в className функцию с { isActive },
 * чтобы подсветить пункт меню текущей страницы.
 */
const navLinkClass = ({ isActive }) =>
  isActive ? 'font-semibold text-brand-600' : 'text-slate-600 hover:text-brand-600';

export function Header() {
  const user = useAuthStore((state) => state.user);

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to={ROUTES.HOME} className="font-display text-xl font-bold text-slate-900">
          Luminex<span className="text-brand-500">Media</span>
        </Link>

        <nav className="flex flex-wrap gap-6">
          {NAV_ITEMS.map((item) => (
            // end: '/' подсвечивается только на главной, а не на всех страницах
            <NavLink key={item.to} to={item.to} end className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Залогиненному показываем вход в панель вместо «შესვლა» */}
        <Link
          to={user ? ROUTES.ADMIN : ROUTES.LOGIN}
          className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          {user ? 'პანელი' : 'შესვლა'}
        </Link>
      </div>
    </header>
  );
}

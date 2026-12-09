import { Link, NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '@/features/auth';
import { LanguageSwitcher, ThemeToggle } from '@/features/preferences';

const ADMIN_NAV = [
  { to: ROUTES.ADMIN, labelKey: 'admin.dashboard', end: true }, // end: თორემ /admin ყველა /admin/*-ზე აქტიური იქნება
  { to: ROUTES.ADMIN_REQUESTS, labelKey: 'admin.requests' },
  { to: ROUTES.ADMIN_PRODUCTS, labelKey: 'admin.products' },
];

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 ${
    isActive ? 'bg-brand-500 text-white' : 'text-slate-300 hover:bg-white/10'
  }`;

// ადმინ-პანელის „ჩარჩო“: მუქი გვერდითი მენიუ + კონტენტი. მობილურზე მენიუ ზემოთაა, md+-ზე - მარცხნივ
export function AdminLayout() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      {/* მენიუ ორივე თემაში მუქია */}
      <aside className="flex flex-col bg-surface-dark p-4 md:w-60">
        <p className="mb-6 font-display text-lg font-bold text-white">Luminex Admin</p>
        <nav className="space-y-1">
          {ADMIN_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-4 md:mt-auto">
          <div className="flex items-center gap-2">
            <LanguageSwitcher onDark />
            <ThemeToggle onDark />
          </div>
          <div>
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-slate-400">
              {user?.role ? t(`admin.roles.${user.role}`) : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={logout} // user გახდება null და ProtectedRoute თავად გადაგვიყვანს /login-ზე
            className="text-sm text-slate-400 hover:text-white"
          >
            {t('admin.logout')}
          </button>
          <Link to={ROUTES.HOME} className="block text-sm text-slate-400 hover:text-white">
            {t('admin.backToSite')}
          </Link>
        </div>
      </aside>

      <main className="flex-1 bg-surface-muted p-6">
        <Outlet />
      </main>
    </div>
  );
}

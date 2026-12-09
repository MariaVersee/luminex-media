import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '@/features/auth';
import { LanguageSwitcher, ThemeToggle } from '@/features/preferences';

// მენიუ მონაცემებითაა აღწერილი: to + თარგმანის გასაღები
const NAV_ITEMS = [
  { to: ROUTES.HOME, labelKey: 'nav.home' },
  { to: ROUTES.CATALOG, labelKey: 'nav.catalog' },
  { to: ROUTES.CALCULATOR, labelKey: 'nav.calculator' },
  { to: ROUTES.CONSULTATION, labelKey: 'nav.consultation' },
];

// NavLink className-ს გადასცემს { isActive }-ს - მიმდინარე გვერდის პუნქტის გამოსაყოფად
const navLinkClass = ({ isActive }) =>
  isActive ? 'font-semibold text-brand-600' : 'text-muted hover:text-brand-600';

export function Header() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to={ROUTES.HOME} className="font-display text-xl font-bold text-fg">
          Luminex<span className="text-brand-500">Media</span>
        </Link>

        <nav aria-label={t('nav.mainMenu')} className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            // end: '/' მხოლოდ მთავარ გვერდზე გამოიყოფა
            <NavLink key={item.to} to={item.to} end className={navLinkClass}>
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          {/* შესულ მომხმარებელს „შესვლის“ ნაცვლად პანელის ბმულს ვაჩვენებთ */}
          <Link
            to={user ? ROUTES.ADMIN : ROUTES.LOGIN}
            className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
          >
            {user ? t('nav.panel') : t('nav.login')}
          </Link>
        </div>
      </div>
    </header>
  );
}

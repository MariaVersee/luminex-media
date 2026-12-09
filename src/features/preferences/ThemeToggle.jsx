import { useTranslation } from 'react-i18next';
import { FaMoon, FaSun } from 'react-icons/fa6';
import { useThemeStore } from './useThemeStore';

// დღე/ღამის ღილაკი: ვაჩვენებთ იმ თემის ხატულას, რაზეც გადავალთ. onDark - მუქ ფონზე დგას
export function ThemeToggle({ onDark = false }) {
  const { t } = useTranslation();
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  const isDark = theme === 'dark';
  const label = isDark ? t('preferences.toLight') : t('preferences.toDark');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`flex size-9 items-center justify-center rounded-lg border transition ${
        onDark
          ? 'border-white/15 text-slate-300 hover:bg-white/10 hover:text-white'
          : 'border-line text-muted hover:border-brand-500 hover:text-brand-600'
      }`}
    >
      {isDark ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
    </button>
  );
}

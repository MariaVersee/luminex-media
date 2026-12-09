import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '@/i18n';

// ენის გადამრთველი KA / EN / RU. onDark - მუქ ფონზე დგას (ადმინ-მენიუ)
export function LanguageSwitcher({ onDark = false }) {
  const { t, i18n } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t('preferences.language')}
      className={`flex rounded-lg border p-0.5 ${onDark ? 'border-white/15' : 'border-line'}`}
    >
      {LANGUAGES.map((language) => {
        const isActive = i18n.language === language.code;
        return (
          <button
            key={language.code}
            type="button"
            lang={language.code}
            title={language.name}
            aria-pressed={isActive}
            onClick={() => i18n.changeLanguage(language.code)}
            className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
              isActive
                ? 'bg-brand-500 text-white'
                : onDark
                  ? 'text-slate-300 hover:text-white'
                  : 'text-muted hover:text-brand-600'
            }`}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}

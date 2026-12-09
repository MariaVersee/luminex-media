import { useTranslation } from 'react-i18next';
import { translateMessage } from '@/i18n/messages';

// ფორმის ველი: წარწერა + ველი + მინიშნება ან შეცდომა.
// Yup-ის error.message თარგმანის გასაღებია - შეცდომა მიმდინარე ენაზე ჩანს
export function FormField({ label, error, hint, required, children }) {
  const { t } = useTranslation();

  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-fg-soft">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
      {error ? (
        <span role="alert" className="mt-1 block text-sm text-red-600 dark:text-red-400">
          {translateMessage(t, error.message)}
        </span>
      ) : (
        hint && <span className="mt-1 block text-xs text-subtle">{hint}</span>
      )}
    </label>
  );
}

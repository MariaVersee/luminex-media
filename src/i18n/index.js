import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ka from './locales/ka.json';
import en from './locales/en.json';
import ru from './locales/ru.json';

/**
 * თარგმანები (i18next). ტექსტები locales/*.json-შია გასაღებებით.
 * კომპონენტში: const { t } = useTranslation(); t('nav.catalog')
 */
export const LANGUAGES = [
  { code: 'ka', label: 'KA', name: 'ქართული', locale: 'ka-GE' },
  { code: 'en', label: 'EN', name: 'English', locale: 'en-GB' },
  { code: 'ru', label: 'RU', name: 'Русский', locale: 'ru-RU' },
];

export const DEFAULT_LANGUAGE = 'ka';
const STORAGE_KEY = 'luminex-language';

// localStorage შეიძლება მიუწვდომელი იყოს (პრივატული რეჟიმი) - ამიტომ try/catch
function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.some((language) => language.code === saved) ? saved : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

i18n.use(initReactI18next).init({
  resources: { ka: { translation: ka }, en: { translation: en }, ru: { translation: ru } },
  lng: readSavedLanguage(),
  fallbackLng: DEFAULT_LANGUAGE, // თუ გასაღები en/ru-ში არ არის - ვაჩვენებთ ქართულს
  interpolation: { escapeValue: false }, // React თავად იცავს XSS-ისგან
});

// ენის შეცვლისას: ვიმახსოვრებთ არჩევანს და ვაახლებთ <html lang>
function applyLanguage(language) {
  document.documentElement.lang = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // ენა უბრალოდ არ დაიმახსოვრება
  }
}

applyLanguage(i18n.language);
i18n.on('languageChanged', applyLanguage);

// 'ru' → 'ru-RU' - თარიღების ფორმატირებისთვის (Intl)
export function getLocale(language) {
  return LANGUAGES.find((item) => item.code === language)?.locale ?? 'ka-GE';
}

export default i18n;

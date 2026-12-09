import { DEFAULT_LANGUAGE } from '@/i18n';

// ბაზის ტექსტი საჭირო ენაზე: სტრიქონი (ძველი მონაცემები) ან { ka, en, ru }. თარგმანის არქონისას - ქართული
export function localized(value, language) {
  if (!value || typeof value === 'string') return value ?? '';
  return value[language] || value[DEFAULT_LANGUAGE] || '';
}

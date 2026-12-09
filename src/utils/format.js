import { getLocale } from '@/i18n';

/**
 * 6132.5 → «6 133»: ათასებს შორის ჰარი, როგორც საქართველოშია მიღებული.
 * Intl-ს currency: 'GEL'-ით არ ვიყენებთ - Chrome აჩვენებს «GEL 3,200».
 */
export function formatNumber(value, fractionDigits = 0) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
    .format(value)
    .replaceAll(',', ' ');
}

// 3200 → «3 200 ₾»
export function formatGel(value) {
  return `${formatNumber(value)} ₾`;
}

// ISO თარიღი → თარიღი და დრო არჩეული ენის ფორმატში (ka-GE / en-GB / ru-RU)
export function formatDate(isoString, language) {
  return new Intl.DateTimeFormat(getLocale(language), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoString));
}

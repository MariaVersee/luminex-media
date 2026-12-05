const numberFormatter = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/**
 * 3200 → «3 200 ₾» (как принято в Грузии: пробел между тысячами, ₾ после числа).
 *
 * Почему не Intl с currency: 'GEL'? Разные браузеры по-разному форматируют
 * грузинскую валюту (Chrome показывает «GEL 3,200»). Здесь результат одинаковый везде.
 * @param {number} value
 */
export function formatGel(value) {
  return `${numberFormatter.format(value).replaceAll(',', ' ')} ₾`;
}

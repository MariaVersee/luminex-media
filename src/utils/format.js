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

/**
 * 6132.5 → «6 133». Для кВт·ч, м² и прочих чисел без валюты.
 * @param {number} value
 * @param {number} [fractionDigits=0]
 */
export function formatNumber(value, fractionDigits = 0) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
    .format(value)
    .replaceAll(',', ' ');
}

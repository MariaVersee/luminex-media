/**
 * Общий вид полей ввода.
 * aria-invalid:… — стиль включается, когда у поля aria-invalid="true" (есть ошибка).
 * Это заодно подсказывает программам чтения с экрана, что поле заполнено неверно.
 */
export const fieldClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-800 ' +
  'focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none ' +
  'disabled:bg-slate-100 aria-invalid:border-red-500 aria-invalid:ring-red-100';

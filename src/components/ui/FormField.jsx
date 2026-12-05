/**
 * Обёртка поля формы: подпись + само поле + подсказка или текст ошибки.
 * Используется во всех формах проекта — вид полей везде одинаковый.
 *
 * @param {{ label: string, error?: { message?: string }, hint?: string,
 *           required?: boolean, children: React.ReactNode }} props
 */
export function FormField({ label, error, hint, required, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </span>
      {children}
      {error ? (
        <span role="alert" className="mt-1 block text-sm text-red-600">
          {error.message}
        </span>
      ) : (
        hint && <span className="mt-1 block text-xs text-slate-400">{hint}</span>
      )}
    </label>
  );
}

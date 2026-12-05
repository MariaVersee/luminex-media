const VARIANTS = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  secondary: 'border border-slate-300 bg-white text-slate-700 hover:border-brand-500',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

/**
 * Кнопка проекта.
 * @param {{ variant?: 'primary'|'secondary'|'danger', isLoading?: boolean }} props
 * isLoading блокирует кнопку и показывает «…» — защита от двойной отправки формы.
 */
export function Button({
  variant = 'primary',
  isLoading = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`rounded-lg px-5 py-2.5 font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {isLoading ? 'იგზავნება…' : children}
    </button>
  );
}

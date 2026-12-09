import { useTranslation } from 'react-i18next';

const VARIANTS = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  secondary: 'border border-line-strong bg-surface text-fg-soft hover:border-brand-500',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

// პროექტის ღილაკი. isLoading ბლოკავს ღილაკს - ფორმა ორჯერ არ გაიგზავნება
export function Button({
  variant = 'primary',
  isLoading = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const { t } = useTranslation();

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`rounded-lg px-5 py-2.5 font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {isLoading ? t('common.sending') : children}
    </button>
  );
}

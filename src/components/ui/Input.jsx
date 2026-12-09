import { fieldClass } from './fieldStyles';

// React 19-ში ref ჩვეულებრივი prop-ია, ამიტომ {...register()} forwardRef-ის გარეშე მუშაობს
export function Input({ className = '', ...props }) {
  return <input className={`${fieldClass} ${className}`} {...props} />;
}

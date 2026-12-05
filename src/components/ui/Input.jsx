import { fieldClass } from './fieldStyles';

/**
 * В React 19 ref передаётся как обычный prop, поэтому {...register('name')}
 * из react-hook-form (там внутри есть ref) работает без forwardRef.
 */
export function Input({ className = '', ...props }) {
  return <input className={`${fieldClass} ${className}`} {...props} />;
}

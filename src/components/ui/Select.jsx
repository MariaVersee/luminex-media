import { fieldClass } from './fieldStyles';

export function Select({ className = '', children, ...props }) {
  return (
    <select className={`${fieldClass} ${className}`} {...props}>
      {children}
    </select>
  );
}

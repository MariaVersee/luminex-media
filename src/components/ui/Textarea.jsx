import { fieldClass } from './fieldStyles';

export function Textarea({ className = '', ...props }) {
  return <textarea className={`${fieldClass} ${className}`} {...props} />;
}

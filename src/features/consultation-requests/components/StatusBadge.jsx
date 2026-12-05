import { REQUEST_STATUS_LABELS, REQUEST_STATUS_STYLES } from '../constants';

/** @param {{ status: string }} props */
export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${REQUEST_STATUS_STYLES[status]}`}
    >
      {REQUEST_STATUS_LABELS[status] ?? status}
    </span>
  );
}

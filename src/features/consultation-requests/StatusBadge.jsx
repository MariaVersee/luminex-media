import { useTranslation } from 'react-i18next';
import { REQUEST_STATUS_STYLES } from './constants';

export function StatusBadge({ status }) {
  const { t } = useTranslation();

  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${REQUEST_STATUS_STYLES[status]}`}
    >
      {t(`status.${status}`)}
    </span>
  );
}

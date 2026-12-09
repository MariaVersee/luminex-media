import { useTranslation } from 'react-i18next';
import { REQUEST_STATUS_ORDER } from './constants';

// სტატისტიკის ბარათები: სულ რამდენი განაცხადია და რამდენი თითოეულ სტატუსში
export function RequestsStats({ requests }) {
  const { t } = useTranslation();
  const countByStatus = (status) => requests.filter((request) => request.status === status).length;
  const totalArea = requests.reduce((sum, request) => sum + Number(request.area || 0), 0);

  const cards = [
    { id: 'total', label: t('admin.stats.total'), value: requests.length },
    ...REQUEST_STATUS_ORDER.map((status) => ({
      id: status,
      label: t(`status.${status}`),
      value: countByStatus(status),
    })),
    {
      id: 'area',
      label: t('admin.stats.totalArea'),
      value: `${Math.round(totalArea)} ${t('units.sqm')}`,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <div key={card.id} className="rounded-2xl border border-line bg-surface p-4">
          <p className="text-sm text-muted">{card.label}</p>
          <p className="mt-1 font-display text-2xl font-bold text-fg">{card.value}</p>
        </div>
      ))}
    </div>
  );
}

import { REQUEST_STATUS_LABELS, REQUEST_STATUS_ORDER } from '../constants';

/**
 * Карточки статистики: всего заявок и сколько в каждом статусе.
 * Цифры вычисляются из списка — отдельно их не храним.
 * @param {{ requests: Array<{ status: string, area: number }> }} props
 */
export function RequestsStats({ requests }) {
  const countByStatus = (status) => requests.filter((request) => request.status === status).length;
  const totalArea = requests.reduce((sum, request) => sum + Number(request.area || 0), 0);

  const cards = [
    { label: 'სულ განაცხადი', value: requests.length },
    ...REQUEST_STATUS_ORDER.map((status) => ({
      label: REQUEST_STATUS_LABELS[status],
      value: countByStatus(status),
    })),
    { label: 'ჯამური ფართობი', value: `${Math.round(totalArea)} მ²` },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-sm text-slate-500">{card.label}</p>
          <p className="mt-1 font-display text-2xl font-bold text-slate-900">{card.value}</p>
        </div>
      ))}
    </div>
  );
}

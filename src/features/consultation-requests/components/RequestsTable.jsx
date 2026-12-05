import { getSegmentName } from '@/config/segments';
import { useProductList } from '@/features/products';
import { formatDate } from '@/utils/format';
import { REQUEST_STATUS_LABELS, REQUEST_STATUS_ORDER } from '../constants';
import { useRequestsStore } from '../store/useRequestsStore';
import { StatusBadge } from './StatusBadge';

/**
 * Таблица заявок.
 * @param {{ requests: Array<object>, compact?: boolean }} props
 * compact — короткая версия для Dashboard: без смены статуса и удаления.
 */
export function RequestsTable({ requests, compact = false }) {
  const products = useProductList();
  const changeStatus = useRequestsStore((state) => state.changeStatus);
  const removeRequest = useRequestsStore((state) => state.removeRequest);

  const getProductName = (id) => products.find((product) => product.id === id)?.name ?? '—';

  const handleDelete = (request) => {
    // Удаление необратимо — спрашиваем подтверждение
    if (window.confirm(`წავშალოთ განაცხადი: ${request.companyName}?`)) {
      removeRequest(request.id);
    }
  };

  if (requests.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
        განაცხადები არ არის
      </p>
    );
  }

  return (
    // overflow-x-auto: на узком экране таблица прокручивается, а не ломает страницу
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">კომპანია</th>
            <th className="px-4 py-3 font-medium">კონტაქტი</th>
            {!compact && <th className="px-4 py-3 font-medium">სეგმენტი / ფირი</th>}
            <th className="px-4 py-3 font-medium">ფართობი</th>
            <th className="px-4 py-3 font-medium">თარიღი</th>
            <th className="px-4 py-3 font-medium">სტატუსი</th>
            {!compact && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {requests.map((request) => (
            <tr key={request.id} className="align-top">
              <td className="px-4 py-3">
                <p className="font-medium text-slate-900">{request.companyName}</p>
                <p className="text-xs text-slate-400">ს/კ {request.companyCode}</p>
              </td>
              <td className="px-4 py-3">
                <p>{request.contactPerson}</p>
                <a href={`tel:${request.phone}`} className="block text-xs text-brand-600">
                  {request.phone}
                </a>
                {!compact && (
                  <a href={`mailto:${request.email}`} className="block text-xs text-brand-600">
                    {request.email}
                  </a>
                )}
              </td>
              {!compact && (
                <td className="px-4 py-3">
                  <p>{getSegmentName(request.segment)}</p>
                  <p className="text-xs text-slate-400">{getProductName(request.productId)}</p>
                  {request.message && (
                    <p className="mt-1 max-w-xs text-xs text-slate-500 italic">{request.message}</p>
                  )}
                </td>
              )}
              <td className="px-4 py-3 whitespace-nowrap">{request.area} მ²</td>
              <td className="px-4 py-3 whitespace-nowrap text-slate-500">
                {formatDate(request.createdAt)}
              </td>
              <td className="px-4 py-3">
                {compact ? (
                  <StatusBadge status={request.status} />
                ) : (
                  <select
                    aria-label="სტატუსის შეცვლა"
                    value={request.status}
                    onChange={(event) => changeStatus(request.id, event.target.value)}
                    className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm focus:border-brand-500 focus:outline-none"
                  >
                    {REQUEST_STATUS_ORDER.map((status) => (
                      <option key={status} value={status}>
                        {REQUEST_STATUS_LABELS[status]}
                      </option>
                    ))}
                  </select>
                )}
              </td>
              {!compact && (
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(request)}
                    className="text-sm text-red-600 hover:underline"
                  >
                    წაშლა
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useTranslation } from 'react-i18next';
import { useProductList } from '@/features/products';
import { formatDate } from '@/utils/format';
import { REQUEST_STATUS_ORDER } from './constants';
import { useRequestsStore } from './useRequestsStore';
import { StatusBadge } from './StatusBadge';

// განაცხადების ცხრილი. compact - მოკლე ვერსია Dashboard-ისთვის (სტატუსის შეცვლისა და წაშლის გარეშე)
export function RequestsTable({ requests, compact = false }) {
  const { t, i18n } = useTranslation();
  const products = useProductList();
  const changeStatus = useRequestsStore((state) => state.changeStatus);
  const removeRequest = useRequestsStore((state) => state.removeRequest);

  const getProductName = (id) => products.find((product) => product.id === id)?.name ?? '-';

  const handleDelete = (request) => {
    // წაშლა შეუქცევადია - ვითხოვთ დადასტურებას
    if (window.confirm(t('admin.confirmDeleteRequest', { name: request.companyName }))) {
      removeRequest(request.id);
    }
  };

  if (requests.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line-strong p-8 text-center text-muted">
        {t('admin.noRequests')}
      </p>
    );
  }

  return (
    // overflow-x-auto: ვიწრო ეკრანზე ცხრილი გადაიხვევა და გვერდს არ არღვევს
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-muted text-muted">
          <tr>
            <th className="px-4 py-3 font-medium">{t('admin.columns.company')}</th>
            <th className="px-4 py-3 font-medium">{t('admin.columns.contact')}</th>
            {!compact && (
              <th className="px-4 py-3 font-medium">{t('admin.columns.segmentFilm')}</th>
            )}
            <th className="px-4 py-3 font-medium">{t('admin.columns.area')}</th>
            <th className="px-4 py-3 font-medium">{t('admin.columns.date')}</th>
            <th className="px-4 py-3 font-medium">{t('admin.columns.status')}</th>
            {!compact && <th className="px-4 py-3" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {requests.map((request) => (
            <tr key={request.id} className="align-top">
              <td className="px-4 py-3">
                <p className="font-medium text-fg">{request.companyName}</p>
                <p className="text-xs text-subtle">
                  {t('admin.companyCodeShort')} {request.companyCode}
                </p>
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
                  <p>{t(`segments.${request.segment}`)}</p>
                  <p className="text-xs text-subtle">{getProductName(request.productId)}</p>
                  {request.message && (
                    <p className="mt-1 max-w-xs text-xs text-muted italic">{request.message}</p>
                  )}
                </td>
              )}
              <td className="px-4 py-3 whitespace-nowrap">
                {request.area} {t('units.sqm')}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-muted">
                {/* თარიღი არჩეული ენის ფორმატში */}
                {formatDate(request.createdAt, i18n.language)}
              </td>
              <td className="px-4 py-3">
                {compact ? (
                  <StatusBadge status={request.status} />
                ) : (
                  <select
                    aria-label={t('admin.changeStatus')}
                    value={request.status}
                    onChange={(event) => changeStatus(request.id, event.target.value)}
                    className="rounded-lg border border-line-strong bg-surface px-2 py-1 text-sm focus:border-brand-500 focus:outline-none"
                  >
                    {REQUEST_STATUS_ORDER.map((status) => (
                      <option key={status} value={status}>
                        {t(`status.${status}`)}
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
                    className="text-sm text-red-600 hover:underline dark:text-red-400"
                  >
                    {t('common.delete')}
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

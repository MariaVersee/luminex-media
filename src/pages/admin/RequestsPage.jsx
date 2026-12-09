import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  REQUEST_STATUS_ORDER,
  RequestsTable,
  useRequestsStore,
} from '@/features/consultation-requests';

const tabClass = (isActive) =>
  `rounded-full px-4 py-1.5 text-sm transition ${
    isActive ? 'bg-brand-500 text-white' : 'bg-surface text-muted hover:bg-surface-sunken'
  }`;

// ყველა B2B განაცხადი: ფილტრი სტატუსით + ცხრილი. ფილტრი ლოკალური useState-ია - მხოლოდ ამ გვერდს სჭირდება
export default function RequestsPage() {
  const { t } = useTranslation();
  const requests = useRequestsStore((state) => state.requests);
  const isLoading = useRequestsStore((state) => state.isLoading);
  const error = useRequestsStore((state) => state.error);
  const fetchRequests = useRequestsStore((state) => state.fetchRequests);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const countByStatus = (status) => requests.filter((request) => request.status === status).length;
  const visibleRequests =
    statusFilter === 'all'
      ? requests
      : requests.filter((request) => request.status === statusFilter);

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-fg">{t('admin.requests')}</h1>
        <p className="text-muted">{t('admin.requestsSubtitle')}</p>
      </header>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={tabClass(statusFilter === 'all')}
          onClick={() => setStatusFilter('all')}
        >
          {t('common.all')} ({requests.length})
        </button>
        {REQUEST_STATUS_ORDER.map((status) => (
          <button
            key={status}
            type="button"
            className={tabClass(statusFilter === status)}
            onClick={() => setStatusFilter(status)}
          >
            {t(`status.${status}`)} ({countByStatus(status)})
          </button>
        ))}
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-red-700 dark:bg-red-500/10 dark:text-red-300">
          {t(error)}
        </p>
      )}
      {isLoading && requests.length === 0 ? (
        <p className="text-muted">{t('common.loading')}</p>
      ) : (
        <RequestsTable requests={visibleRequests} />
      )}
    </section>
  );
}

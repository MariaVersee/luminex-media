import { useEffect, useMemo, useState } from 'react';
import {
  REQUEST_STATUS_LABELS,
  REQUEST_STATUS_ORDER,
  RequestsTable,
  useRequestsStore,
} from '@/features/consultation-requests';

const tabClass = (isActive) =>
  `rounded-full px-4 py-1.5 text-sm transition ${
    isActive ? 'bg-brand-500 text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
  }`;

/**
 * Все B2B-заявки: фильтр по статусу + таблица со сменой статуса и удалением.
 * Фильтр — локальный useState: он нужен только этой странице.
 */
export default function RequestsPage() {
  const requests = useRequestsStore((state) => state.requests);
  const isLoading = useRequestsStore((state) => state.isLoading);
  const error = useRequestsStore((state) => state.error);
  const fetchRequests = useRequestsStore((state) => state.fetchRequests);
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const visibleRequests = useMemo(
    () =>
      statusFilter === 'all'
        ? requests
        : requests.filter((request) => request.status === statusFilter),
    [requests, statusFilter],
  );

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">განაცხადები</h1>
        <p className="text-slate-500">შეცვალეთ სტატუსი, როცა განაცხადი შემდეგ ეტაპზე გადადის</p>
      </header>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className={tabClass(statusFilter === 'all')}
          onClick={() => setStatusFilter('all')}
        >
          ყველა ({requests.length})
        </button>
        {REQUEST_STATUS_ORDER.map((status) => (
          <button
            key={status}
            type="button"
            className={tabClass(statusFilter === status)}
            onClick={() => setStatusFilter(status)}
          >
            {REQUEST_STATUS_LABELS[status]} (
            {requests.filter((request) => request.status === status).length})
          </button>
        ))}
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      {isLoading && requests.length === 0 ? (
        <p className="text-slate-500">იტვირთება…</p>
      ) : (
        <RequestsTable requests={visibleRequests} />
      )}
    </section>
  );
}

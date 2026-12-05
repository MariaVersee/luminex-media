import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RequestsStats, RequestsTable, useRequestsStore } from '@/features/consultation-requests';
import { useAuthStore } from '@/features/auth';
import { ROUTES } from '@/config/routes';

/**
 * Обзор для менеджера: статистика по статусам + 5 последних заявок.
 */
export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const requests = useRequestsStore((state) => state.requests);
  const isLoading = useRequestsStore((state) => state.isLoading);
  const error = useRequestsStore((state) => state.error);
  const fetchRequests = useRequestsStore((state) => state.fetchRequests);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return (
    <section className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">გამარჯობა, {user?.name}!</h1>
        <p className="text-slate-500">შემოსული განაცხადების მიმოხილვა</p>
      </header>

      {error && <p className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>}
      {isLoading && requests.length === 0 ? (
        <p className="text-slate-500">იტვირთება…</p>
      ) : (
        <>
          <RequestsStats requests={requests} />

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">ბოლო განაცხადები</h2>
              <Link to={ROUTES.ADMIN_REQUESTS} className="text-sm text-brand-600 hover:underline">
                ყველა →
              </Link>
            </div>
            {/* Список с сервера уже отсортирован: новые сверху */}
            <RequestsTable requests={requests.slice(0, 5)} compact />
          </div>
        </>
      )}
    </section>
  );
}

import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { RequestsStats, RequestsTable, useRequestsStore } from '@/features/consultation-requests';
import { useAuthStore } from '@/features/auth';
import { ROUTES } from '@/config/routes';

// მენეჯერის მიმოხილვა: სტატისტიკა სტატუსების მიხედვით + 5 ბოლო განაცხადი
export default function DashboardPage() {
  const { t } = useTranslation();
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
        <h1 className="text-2xl font-bold text-fg">{t('admin.greeting', { name: user?.name })}</h1>
        <p className="text-muted">{t('admin.overview')}</p>
      </header>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-red-700 dark:bg-red-500/10 dark:text-red-300">
          {t(error)}
        </p>
      )}
      {isLoading && requests.length === 0 ? (
        <p className="text-muted">{t('common.loading')}</p>
      ) : (
        <>
          <RequestsStats requests={requests} />

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-fg">{t('admin.latestRequests')}</h2>
              <Link to={ROUTES.ADMIN_REQUESTS} className="text-sm text-brand-600 hover:underline">
                {t('admin.viewAll')}
              </Link>
            </div>
            {/* სერვერის სია უკვე დალაგებულია: ახლები ზემოთ */}
            <RequestsTable requests={requests.slice(0, 5)} compact />
          </div>
        </>
      )}
    </section>
  );
}

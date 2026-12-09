import { Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LoginForm, useAuthStore } from '@/features/auth';
import { ROUTES } from '@/config/routes';

// მენეჯერის/ადმინის შესვლა. უკვე შესულს პირდაპირ პანელში ვაგზავნით
export default function LoginPage() {
  const { t } = useTranslation();
  const user = useAuthStore((state) => state.user);

  if (user) return <Navigate to={ROUTES.ADMIN} replace />;

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-bold text-fg">{t('auth.title')}</h1>
      <p className="mt-2 mb-8 text-muted">{t('auth.subtitle')}</p>

      <div className="rounded-2xl border border-line bg-surface p-6">
        <LoginForm />
      </div>
    </section>
  );
}

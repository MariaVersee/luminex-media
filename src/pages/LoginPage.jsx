import { Navigate } from 'react-router-dom';
import { LoginForm, useAuthStore } from '@/features/auth';
import { ROUTES } from '@/config/routes';

/**
 * Вход для менеджера/админа. Уже залогиненного сразу отправляем в панель.
 */
export default function LoginPage() {
  const user = useAuthStore((state) => state.user);

  if (user) return <Navigate to={ROUTES.ADMIN} replace />;

  return (
    <section className="mx-auto max-w-md py-8">
      <h1 className="text-3xl font-bold text-slate-900">შესვლა</h1>
      <p className="mt-2 mb-8 text-slate-500">მენეჯერის პანელი</p>

      <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <LoginForm />
      </div>

      {/* Подсказка для проверяющего на защите. В реальном проекте её бы не было */}
      <div className="mt-6 rounded-xl bg-brand-50 p-4 text-sm text-brand-700">
        <p className="font-medium">სადემონსტრაციო ანგარიში</p>
        <p className="mt-1">admin@luminex.ge / admin123</p>
      </div>
    </section>
  );
}

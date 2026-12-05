import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Пропускает дальше только залогиненного пользователя.
 * Незалогиненного отправляет на /login и запоминает, куда он шёл (state.from),
 * чтобы после входа вернуть его туда же.
 *
 * allowedRoles — необязательно: например ['admin'], если раздел только для админа.
 *
 * ⚠️ Это защита интерфейса (UX), а не данных: json-server отдаёт данные всем.
 * Настоящую защиту делает backend.
 */
export function ProtectedRoute({ allowedRoles, children }) {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={ROUTES.ADMIN} replace />;
  }

  return children;
}

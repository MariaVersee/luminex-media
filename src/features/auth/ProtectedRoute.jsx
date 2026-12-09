import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { useAuthStore } from './useAuthStore';

/**
 * შიგნით მხოლოდ ავტორიზებულ მომხმარებელს უშვებს.
 * სხვას /login-ზე გადაამისამართებს და იმახსოვრებს, საით მიდიოდა (state.from).
 * ⚠️ ეს მხოლოდ ინტერფეისის დაცვაა - მონაცემებს რეალურად backend იცავს.
 */
export function ProtectedRoute({ children }) {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />;
  }

  return children;
}

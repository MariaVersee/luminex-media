/**
 * Временная заглушка: пропускает всех.
 * Место в роутере занято уже сейчас, чтобы потом не трогать router.jsx.
 * TODO(auth): брать пользователя из auth store; если его нет — <Navigate to="/login" />.
 */
export function ProtectedRoute({ children }) {
  return children;
}

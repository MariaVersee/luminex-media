/**
 * Все URL-адреса приложения в одном месте.
 * Используем ROUTES.CATALOG вместо строки '/catalog': если адрес поменяется,
 * правим одну строку, а опечатку в имени константы подсветит редактор.
 */
export const ROUTES = {
  HOME: '/',
  CATALOG: '/catalog',
  CALCULATOR: '/calculator',
  CONSULTATION: '/consultation',
  LOGIN: '/login',
  ADMIN: '/admin',
  ADMIN_REQUESTS: '/admin/requests',
  ADMIN_PRODUCTS: '/admin/products',
  ADMIN_CASES: '/admin/cases',
};

import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/config/routes';
import { MainLayout } from '@/components/layout/MainLayout';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { ProtectedRoute } from '@/features/auth';

import HomePage from '@/pages/HomePage';
import CatalogPage from '@/pages/CatalogPage';
import CalculatorPage from '@/pages/CalculatorPage';
import ConsultationPage from '@/pages/ConsultationPage';
import LoginPage from '@/pages/LoginPage';
import NotFoundPage from '@/pages/NotFoundPage';
import DashboardPage from '@/pages/admin/DashboardPage';
import RequestsPage from '@/pages/admin/RequestsPage';
import ProductsAdminPage from '@/pages/admin/ProductsAdminPage';

export const router = createBrowserRouter([
  // საჯარო ნაწილი: ყველა გვერდს საერთო MainLayout აქვს (ჰედერი + ფუტერი)
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: ROUTES.CATALOG, element: <CatalogPage /> },
      { path: ROUTES.CALCULATOR, element: <CalculatorPage /> },
      { path: ROUTES.CONSULTATION, element: <ConsultationPage /> },
      { path: ROUTES.LOGIN, element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> }, // ნებისმიერი უცნობი მისამართი
    ],
  },

  // ადმინკა: ProtectedRoute მთელ შტოს ერთხელ ფარავს - თითო გვერდის ცალკე დაცვა საჭირო არ არის
  {
    path: ROUTES.ADMIN,
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> }, // index = თავად /admin
      { path: 'requests', element: <RequestsPage /> }, // ფარდობითი გზა → /admin/requests
      { path: 'products', element: <ProductsAdminPage /> },
    ],
  },
]);

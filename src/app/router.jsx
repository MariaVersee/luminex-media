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
import CasesAdminPage from '@/pages/admin/CasesAdminPage';

export const router = createBrowserRouter([
  // Публичная часть: у всех дочерних страниц общий MainLayout (шапка + футер)
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: ROUTES.CATALOG, element: <CatalogPage /> },
      { path: ROUTES.CALCULATOR, element: <CalculatorPage /> },
      { path: ROUTES.CONSULTATION, element: <ConsultationPage /> },
      { path: ROUTES.LOGIN, element: <LoginPage /> },
      { path: '*', element: <NotFoundPage /> }, // любой неизвестный адрес
    ],
  },

  // Админка: ProtectedRoute оборачивает ВСЮ ветку один раз,
  // поэтому каждую страницу отдельно защищать не нужно
  {
    path: ROUTES.ADMIN,
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> }, // index = сам /admin
      { path: 'requests', element: <RequestsPage /> }, // относительный путь → /admin/requests
      { path: 'products', element: <ProductsAdminPage /> },
      { path: 'cases', element: <CasesAdminPage /> },
    ],
  },
]);

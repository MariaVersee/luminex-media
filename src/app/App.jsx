import { RouterProvider } from 'react-router-dom';
import { router } from './router';

/**
 * Корневой компонент. Сам ничего не рисует —
 * отдаёт управление роутеру, который по URL выбирает layout и страницу.
 */
export default function App() {
  return <RouterProvider router={router} />;
}

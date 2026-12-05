import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

/**
 * Общая «рамка» публичных страниц.
 * <Outlet /> — место, куда роутер подставляет текущую страницу.
 * Header и Footer не перерисовываются при переходах — меняется только Outlet.
 */
export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

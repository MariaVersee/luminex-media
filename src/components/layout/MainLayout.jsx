import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

// საჯარო გვერდების საერთო „ჩარჩო“. <Outlet /> - ადგილი, სადაც როუტერი მიმდინარე გვერდს სვამს
export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      {/* სიგანეს თავად გვერდი განსაზღვრავს */}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

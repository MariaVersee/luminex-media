import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useThemeStore } from '@/features/preferences';
import { router } from './router';

// ძირეული კომპონენტი: მართვას როუტერს გადასცემს და <html>-ზე .dark კლასს თემის მიხედვით სვამს
export default function App() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return <RouterProvider router={router} />;
}

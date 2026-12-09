import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// თუ მომხმარებელს ჯერ არ აურჩევია - ვიღებთ სისტემის თემას
function getSystemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * თემა. persist ინახავს არჩევანს localStorage-ში ('luminex-theme').
 * კლასს .dark <html>-ზე სვამს App.jsx, პირველად კი - სკრიპტი index.html-ში, რომ გვერდი არ „აციმციმდეს“.
 */
export const useThemeStore = create(
  persist(
    (set) => ({
      theme: getSystemTheme(),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
    }),
    { name: 'luminex-theme' },
  ),
);

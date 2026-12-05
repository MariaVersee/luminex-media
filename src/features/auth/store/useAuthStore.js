import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { login as loginRequest } from '../api/authApi';

/**
 * Store авторизации.
 *
 * persist — middleware Zustand: сохраняет состояние в localStorage, поэтому
 * после перезагрузки страницы менеджер остаётся залогиненным.
 * partialize — сохраняем ТОЛЬКО user, без isLoading/error.
 */
export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isLoading: false,
      error: null,

      login: async (credentials) => {
        set({ isLoading: true, error: null });
        try {
          const user = await loginRequest(credentials);
          set({ user, isLoading: false });
          return true;
        } catch (error) {
          set({ error: error.message, isLoading: false });
          return false;
        }
      },

      logout: () => set({ user: null, error: null }),

      clearError: () => set({ error: null }),
    }),
    {
      name: 'luminex-auth', // ключ в localStorage
      partialize: (state) => ({ user: state.user }),
    },
  ),
);

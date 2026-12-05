import { create } from 'zustand';
import { getProducts } from '../api/productsApi';
import { INITIAL_FILTERS } from '../constants';

/**
 * Zustand store каталога.
 *
 * Храним только «исходные» данные: список с сервера, статус загрузки и фильтры.
 * Отфильтрованный список НЕ храним — он вычисляется из products + filters
 * (см. hooks/useProducts.js). Правило: что можно вычислить, то не храним.
 */
export const useProductsStore = create((set) => ({
  products: [],
  isLoading: false,
  error: null,
  filters: INITIAL_FILTERS,

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const products = await getProducts();
      set({ products, isLoading: false });
    } catch (error) {
      // apiClient уже превратил ошибку в понятный текст на грузинском
      set({ error: error.message, isLoading: false });
    }
  },

  /** setFilter('pixelPitch', 6) — меняет один фильтр, остальные не трогает */
  setFilter: (key, value) => set((state) => ({ filters: { ...state.filters, [key]: value } })),

  resetFilters: () => set({ filters: INITIAL_FILTERS }),
}));

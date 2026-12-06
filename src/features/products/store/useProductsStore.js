import { create } from 'zustand';
import {
  createProduct as createProductRequest,
  deleteProduct as deleteProductRequest,
  getProducts,
  updateProduct as updateProductRequest,
} from '../api/productsApi';
import { INITIAL_FILTERS } from '../constants';

/**
 * Zustand store продуктов — общий для каталога и админки.
 * Поэтому продукт, добавленный в админке, сразу появляется в каталоге.
 *
 * Храним только «исходные» данные: список с сервера, статус загрузки и фильтры.
 * Отфильтрованный список НЕ храним — он вычисляется (см. hooks/useProducts.js).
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

  // ---------- CRUD для админки ----------
  // Ошибку НЕ ловим здесь, а пробрасываем (throw) — её покажет форма,
  // которая вызвала действие, прямо рядом с кнопкой «Сохранить».

  createProduct: async (product) => {
    const created = await createProductRequest({
      ...product,
      image: null,
      createdAt: new Date().toISOString(),
    });
    set((state) => ({ products: [...state.products, created] }));
  },

  updateProduct: async (id, changes) => {
    const updated = await updateProductRequest(id, changes);
    set((state) => ({
      products: state.products.map((product) => (product.id === id ? updated : product)),
    }));
  },

  deleteProduct: async (id) => {
    await deleteProductRequest(id);
    set((state) => ({ products: state.products.filter((product) => product.id !== id) }));
  },
}));

import { create } from 'zustand';
import * as api from './api/productsApi';
import { INITIAL_FILTERS } from './constants';

/**
 * პროდუქტების store - საერთო კატალოგისა და ადმინკისთვის,
 * ამიტომ ადმინკაში დამატებული პროდუქტი კატალოგშიც მაშინვე ჩანს.
 * გაფილტრულ სიას არ ვინახავთ - ის useProducts.js-ში ითვლება.
 */
export const useProductsStore = create((set) => ({
  products: [],
  isLoading: false,
  error: null,
  filters: INITIAL_FILTERS,

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const products = await api.getProducts();
      set({ products, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false }); // error.message - თარგმანის გასაღები
    }
  },

  // setFilter('pixelPitch', 6) - ცვლის ერთ ფილტრს, დანარჩენს არ ეხება
  setFilter: (key, value) => set((state) => ({ filters: { ...state.filters, [key]: value } })),

  resetFilters: () => set({ filters: INITIAL_FILTERS }),

  // ---------- CRUD ადმინკისთვის ----------
  // შეცდომას აქ არ ვიჭერთ - მას ფორმა აჩვენებს, „შენახვის“ ღილაკთან

  createProduct: async (product) => {
    const created = await api.createProduct({ ...product, createdAt: new Date().toISOString() });
    set((state) => ({ products: [...state.products, created] }));
  },

  updateProduct: async (id, changes) => {
    const updated = await api.updateProduct(id, changes);
    set((state) => ({
      products: state.products.map((product) => (product.id === id ? updated : product)),
    }));
  },

  deleteProduct: async (id) => {
    await api.deleteProduct(id);
    set((state) => ({ products: state.products.filter((product) => product.id !== id) }));
  },
}));

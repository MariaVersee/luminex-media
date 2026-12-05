import { create } from 'zustand';
import { deleteRequest, getRequests, updateRequestStatus } from '../api/requestsApi';

/**
 * Store заявок для админ-панели.
 * Dashboard и страница заявок читают один и тот же список —
 * поэтому он в Zustand, а не в локальном state одной страницы.
 */
export const useRequestsStore = create((set) => ({
  requests: [],
  isLoading: false,
  error: null,

  fetchRequests: async () => {
    set({ isLoading: true, error: null });
    try {
      const requests = await getRequests();
      set({ requests, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  /**
   * Меняем статус на сервере, затем заменяем заявку в списке ответом сервера.
   * map() создаёт новый массив — в React/Zustand state нельзя менять «на месте».
   */
  changeStatus: async (id, status) => {
    try {
      const updated = await updateRequestStatus(id, status);
      set((state) => ({
        requests: state.requests.map((request) => (request.id === id ? updated : request)),
      }));
    } catch (error) {
      set({ error: error.message });
    }
  },

  removeRequest: async (id) => {
    try {
      await deleteRequest(id);
      set((state) => ({ requests: state.requests.filter((request) => request.id !== id) }));
    } catch (error) {
      set({ error: error.message });
    }
  },
}));

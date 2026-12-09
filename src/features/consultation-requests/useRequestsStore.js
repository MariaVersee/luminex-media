import { create } from 'zustand';
import { deleteRequest, getRequests, updateRequestStatus } from './api/requestsApi';

// განაცხადების store ადმინ-პანელისთვის: Dashboard და განაცხადების გვერდი ერთსა და იმავე სიას კითხულობენ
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

  // სერვერზე ვცვლით სტატუსს, შემდეგ სიაში ვანაცვლებთ სერვერის პასუხით (map ქმნის ახალ მასივს)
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

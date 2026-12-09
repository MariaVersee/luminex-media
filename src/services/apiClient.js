import axios from 'axios';

// აპლიკაციის ერთიანი HTTP-კლიენტი: სერვერის მისამართი, სათაურები და შეცდომები - ერთ ადგილას
export const apiClient = axios.create({
  // თუ .env არ არის, ვმუშაობთ ლოკალურ json-server-თან
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
});

// Interceptor: axios-ის ტექნიკურ შეცდომებს თარგმანის გასაღებად ვაქცევთ (errors.network და ა.შ.)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let messageKey = 'errors.generic';

    if (error.code === 'ECONNABORTED') {
      messageKey = 'errors.timeout';
    } else if (!error.response) {
      // პასუხი საერთოდ არ არის: ხშირად json-server არ არის გაშვებული (npm run dev:all)
      messageKey = 'errors.network';
    } else if (error.response.status === 404) {
      messageKey = 'errors.notFound';
    }

    return Promise.reject(new Error(messageKey, { cause: error }));
  },
);

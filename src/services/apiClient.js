import axios from 'axios';

/**
 * Единый HTTP-клиент приложения.
 *
 * Все запросы к серверу идут только через него — так адрес сервера, заголовки
 * и обработка ошибок настраиваются в одном месте. Feature-модули импортируют
 * apiClient и описывают свои запросы в features/<name>/api/*.js.
 */
export const apiClient = axios.create({
  // Если .env нет, работаем с локальным json-server
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
});

/**
 * Interceptor — «перехватчик», через который проходит каждый ответ.
 * Здесь мы превращаем технические ошибки axios в понятное сообщение,
 * которое можно сразу показать пользователю: error.message.
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'დაფიქსირდა შეცდომა. სცადეთ თავიდან.';

    if (error.code === 'ECONNABORTED') {
      message = 'სერვერი არ პასუხობს. სცადეთ მოგვიანებით.';
    } else if (!error.response) {
      // Ответа нет совсем: чаще всего не запущен json-server (npm run server)
      message = 'სერვერთან კავშირი ვერ დამყარდა.';
    } else if (error.response.status === 404) {
      message = 'მოთხოვნილი მონაცემები ვერ მოიძებნა.';
    }

    return Promise.reject(new Error(message, { cause: error }));
  },
);

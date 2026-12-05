import { apiClient } from '@/services/apiClient';

/**
 * Вход через json-server.
 *
 * ⚠️ Учебное упрощение: настоящий backend сам проверяет пароль и возвращает токен,
 * а пароль никогда не уходит в браузер. json-server так не умеет, поэтому мы
 * находим пользователя по email и сравниваем пароль на клиенте.
 * Это ограничение указано в README.
 *
 * @param {{ email: string, password: string }} credentials
 * @returns {Promise<{ id: number, email: string, name: string, role: string }>}
 */
export async function login({ email, password }) {
  const { data: users } = await apiClient.get('/users', { params: { email } });
  const user = users[0];

  if (!user || user.password !== password) {
    throw new Error('ელ-ფოსტა ან პაროლი არასწორია');
  }

  // Пароль в приложении не храним — убираем его из объекта
  // eslint-disable-next-line no-unused-vars
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

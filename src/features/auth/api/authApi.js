import { apiClient } from '@/services/apiClient';

/**
 * შესვლა json-server-ის მეშვეობით.
 * ⚠️ სასწავლო გამარტივება: ნამდვილი backend თავად ამოწმებს პაროლს და აბრუნებს ტოკენს.
 * json-server ამას ვერ აკეთებს, ამიტომ მომხმარებელს email-ით ვპოულობთ და პაროლს კლიენტზე ვადარებთ.
 */
export async function login({ email, password }) {
  const { data: users } = await apiClient.get('/users', { params: { email } });
  const user = users[0];

  if (!user || user.password !== password) {
    throw new Error('errors.invalidCredentials'); // თარგმანის გასაღები
  }

  // პაროლს აპლიკაციაში არ ვინახავთ - ობიექტიდან ვშლით
  // eslint-disable-next-line no-unused-vars
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

import { apiClient } from '@/services/apiClient';

/**
 * Запросы feature «products». Компоненты не знают про URL и axios —
 * они вызывают эти функции и получают готовые данные.
 *
 * json-server 0.17 автоматически даёт REST для коллекции "products":
 *   GET    /products        — список
 *   GET    /products/:id    — один
 *   POST   /products        — создать
 *   PATCH  /products/:id    — изменить часть полей
 *   DELETE /products/:id    — удалить
 */
const RESOURCE = '/products';

/** @returns {Promise<Array<object>>} */
export async function getProducts() {
  const { data } = await apiClient.get(RESOURCE);
  return data;
}

/** @param {number|string} id */
export async function getProductById(id) {
  const { data } = await apiClient.get(`${RESOURCE}/${id}`);
  return data;
}

/** @param {object} product — без id: json-server присвоит его сам */
export async function createProduct(product) {
  const { data } = await apiClient.post(RESOURCE, product);
  return data;
}

/**
 * @param {number|string} id
 * @param {object} changes — только изменённые поля
 */
export async function updateProduct(id, changes) {
  const { data } = await apiClient.patch(`${RESOURCE}/${id}`, changes);
  return data;
}

/** @param {number|string} id */
export async function deleteProduct(id) {
  await apiClient.delete(`${RESOURCE}/${id}`);
}

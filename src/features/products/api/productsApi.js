import { apiClient } from '@/services/apiClient';

/**
 * feature «products»-ის მოთხოვნები. კომპონენტებმა URL-ები და axios არ იციან.
 * json-server 0.17 კოლექციისთვის ავტომატურად იძლევა REST-ს:
 *   GET /products, GET /products/:id, POST /products, PATCH /products/:id, DELETE /products/:id
 */
const RESOURCE = '/products';

export async function getProducts() {
  const { data } = await apiClient.get(RESOURCE);
  return data;
}

export async function getProductById(id) {
  const { data } = await apiClient.get(`${RESOURCE}/${id}`);
  return data;
}

// product - id-ის გარეშე: json-server თავად მიანიჭებს
export async function createProduct(product) {
  const { data } = await apiClient.post(RESOURCE, product);
  return data;
}

// changes - მხოლოდ შეცვლილი ველები
export async function updateProduct(id, changes) {
  const { data } = await apiClient.patch(`${RESOURCE}/${id}`, changes);
  return data;
}

export async function deleteProduct(id) {
  await apiClient.delete(`${RESOURCE}/${id}`);
}

import { apiClient } from '@/services/apiClient';

const RESOURCE = '/requests';

/**
 * Новые заявки — первыми.
 * _sort и _order — параметры json-server 0.17 для сортировки на сервере.
 */
export async function getRequests() {
  const { data } = await apiClient.get(RESOURCE, {
    params: { _sort: 'createdAt', _order: 'desc' },
  });
  return data;
}

/** @param {object} request — данные формы без id */
export async function createRequest(request) {
  const { data } = await apiClient.post(RESOURCE, request);
  return data;
}

/**
 * @param {number} id
 * @param {string} status — одно из значений REQUEST_STATUS
 */
export async function updateRequestStatus(id, status) {
  const { data } = await apiClient.patch(`${RESOURCE}/${id}`, { status });
  return data;
}

/** @param {number} id */
export async function deleteRequest(id) {
  await apiClient.delete(`${RESOURCE}/${id}`);
}

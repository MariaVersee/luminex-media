import { apiClient } from '@/services/apiClient';

const RESOURCE = '/requests';

// ახალი განაცხადები - პირველი. _sort და _order - json-server 0.17-ის პარამეტრები
export async function getRequests() {
  const { data } = await apiClient.get(RESOURCE, {
    params: { _sort: 'createdAt', _order: 'desc' },
  });
  return data;
}

// request - ფორმის მონაცემები id-ის გარეშე
export async function createRequest(request) {
  const { data } = await apiClient.post(RESOURCE, request);
  return data;
}

// status - REQUEST_STATUS-ის ერთ-ერთი მნიშვნელობა
export async function updateRequestStatus(id, status) {
  const { data } = await apiClient.patch(`${RESOURCE}/${id}`, { status });
  return data;
}

export async function deleteRequest(id) {
  await apiClient.delete(`${RESOURCE}/${id}`);
}

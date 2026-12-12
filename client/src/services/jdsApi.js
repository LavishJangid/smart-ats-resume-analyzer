import { apiRequest } from './apiClient';

export const jdsApi = {
  list: () => apiRequest('/jds'),
  get: (id) => apiRequest(`/jds/${id}`),
  create: (payload) =>
    apiRequest('/jds', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) =>
    apiRequest(`/jds/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => apiRequest(`/jds/${id}`, { method: 'DELETE' }),
};

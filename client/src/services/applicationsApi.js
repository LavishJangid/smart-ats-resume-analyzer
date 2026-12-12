import { apiRequest } from './apiClient';

export const applicationsApi = {
  list: (status) =>
    apiRequest(status && status !== 'all' ? `/applications?status=${encodeURIComponent(status)}` : '/applications'),
  stats: () => apiRequest('/applications/stats'),
  create: (payload) =>
    apiRequest('/applications', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) =>
    apiRequest(`/applications/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  remove: (id) => apiRequest(`/applications/${id}`, { method: 'DELETE' }),
};

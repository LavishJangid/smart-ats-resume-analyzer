import { apiRequest } from './apiClient';

export const resumesApi = {
  list: () => apiRequest('/resumes'),
  get: (id) => apiRequest(`/resumes/${id}`),
  parse: (payload) =>
    apiRequest('/resumes/parse', { method: 'POST', body: JSON.stringify(payload) }),
  create: (payload) =>
    apiRequest('/resumes', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id, payload) =>
    apiRequest(`/resumes/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id) => apiRequest(`/resumes/${id}`, { method: 'DELETE' }),
};

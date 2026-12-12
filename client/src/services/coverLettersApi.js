import { apiRequest } from './apiClient';

export const coverLettersApi = {
  list: () => apiRequest('/cover-letters'),
  generate: (payload) =>
    apiRequest('/cover-letters/generate', { method: 'POST', body: JSON.stringify(payload) }),
  save: (payload) =>
    apiRequest('/cover-letters', { method: 'POST', body: JSON.stringify(payload) }),
  remove: (id) => apiRequest(`/cover-letters/${id}`, { method: 'DELETE' }),
};

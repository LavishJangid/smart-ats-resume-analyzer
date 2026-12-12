import { apiRequest } from './apiClient';

export const scansApi = {
  list: (limit = 50) => apiRequest(`/scans?limit=${limit}`),
  get: (id) => apiRequest(`/scans/${id}`),
  analyze: (payload) =>
    apiRequest('/scans/analyze', { method: 'POST', body: JSON.stringify(payload) }),
  extractKeywords: (text, limit = 25) =>
    apiRequest('/scans/extract-keywords', {
      method: 'POST',
      body: JSON.stringify({ text, limit }),
    }),
  remove: (id) => apiRequest(`/scans/${id}`, { method: 'DELETE' }),
  exportMarkdown: (id) => apiRequest(`/scans/${id}/export`),
};

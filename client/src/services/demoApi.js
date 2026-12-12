import { apiRequest } from './apiClient';

export const demoApi = {
  seed: () => apiRequest('/demo/seed', { method: 'POST' }),
};

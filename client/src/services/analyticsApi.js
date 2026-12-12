import { apiRequest } from './apiClient';

export const analyticsApi = {
  overview: () => apiRequest('/analytics/overview'),
  trends: () => apiRequest('/analytics/trends'),
  skillGaps: () => apiRequest('/analytics/skill-gaps'),
  distribution: () => apiRequest('/analytics/distribution'),
};

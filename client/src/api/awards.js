import apiClient from './client';

export function getAwards(params) {
  return apiClient.get('/awards', { params });
}

export function createAward(award) {
  return apiClient.post('/admin/awards', award);
}

export function updateAward(awardId, updates) {
  return apiClient.patch(`/admin/awards/${awardId}`, updates);
}

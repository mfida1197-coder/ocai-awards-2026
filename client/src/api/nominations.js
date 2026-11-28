import apiClient from './client';

export function submitNomination(nomination) {
  return apiClient.post('/nominations', nomination);
}

export function getMyNominations(params) {
  return apiClient.get('/nominations/me', { params });
}

export function getAllNominations(params) {
  return apiClient.get('/admin/nominations', { params });
}

export function reviewNomination(nominationId, decision) {
  return apiClient.patch(`/admin/nominations/${nominationId}/status`, decision);
}

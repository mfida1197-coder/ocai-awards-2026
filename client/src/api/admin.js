import apiClient from './client';

export function getDashboardStats() {
  return apiClient.get('/admin/dashboard');
}

export function getUsers(params) {
  return apiClient.get('/admin/users', { params });
}

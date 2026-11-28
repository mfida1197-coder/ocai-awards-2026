import apiClient from './client';

export function registerUser(details) {
  return apiClient.post('/auth/register', details);
}

export function loginUser(credentials) {
  return apiClient.post('/auth/login', credentials);
}

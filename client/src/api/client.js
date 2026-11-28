import axios from 'axios';
import { readSession } from '../utils/sessionStorage';

export const SESSION_EXPIRED_EVENT = 'ocai-awards:session-expired';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const session = readSession();
  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }
  return config;
});

function toRequestError(error) {
  const requestError = new Error(
    error.response?.data?.message || 'We could not reach the server. Please try again.',
  );
  requestError.status = error.response?.status;
  return requestError;
}

// Every response is { success, data } or { success, message }, so callers only ever see data or an Error.
apiClient.interceptors.response.use(
  (response) => response.data.data,
  (error) => {
    const sentToken = Boolean(error.config?.headers?.Authorization);
    if (error.response?.status === 401 && sentToken) {
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }
    return Promise.reject(toRequestError(error));
  },
);

export default apiClient;

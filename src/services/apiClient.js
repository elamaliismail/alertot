import axios from 'axios';
import { logError, logEvent } from '../utils/logger';

export const apiClient = axios.create({
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  logEvent('network', `${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      message: error.response?.data?.message || error.message || 'Erreur reseau',
      status: error.response?.status || 0,
      cause: error,
    };
    logError('network', error);
    return Promise.reject(normalized);
  },
);

export async function postWithCorsFallback(url, data) {
  try {
    return await apiClient.post(url, data);
  } catch (error) {
    if (error.status === 0 || /cors|network/i.test(error.message)) {
      logEvent('network', 'CORS fallback no-cors test only', { url });
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      return { data: null, noCorsFallback: true };
    }
    throw error;
  }
}

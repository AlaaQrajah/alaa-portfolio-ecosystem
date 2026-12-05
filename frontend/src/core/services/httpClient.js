import axios from 'axios';

/**
 * Factory creating a configured Axios instance with injected auth/locale callbacks.
 */
export function createHttpClient({ baseURL, getToken, getLang, onUnauthorized }) {
  const client = axios.create({
    baseURL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use(
    (config) => {
      const token = getToken?.();
      const lang = getLang?.() || 'en';
      config.headers['Accept-Language'] = lang;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  client.interceptors.response.use(
    (response) => response.data,
    (error) => {
      const status = error?.response?.status;
      if (status === 401) {
        onUnauthorized?.();
      }
      if (!error?.response) {
        return Promise.reject(
          new Error(
            `Cannot reach API (${baseURL}). Ensure the backend server is running and CORS is enabled.`
          )
        );
      }
      const message =
        error?.response?.data?.message ||
        error?.message ||
        'Network error while communicating with API';
      return Promise.reject(new Error(message));
    }
  );

  return client;
}

export default createHttpClient;

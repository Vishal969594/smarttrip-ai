import axios from 'axios';
import type { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { getAuthToken } from '../utils/authToken';

const baseURL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAuthToken();
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (res: AxiosResponse) => res,
  (err: AxiosError) => {
    const data = err.response?.data as { message?: string } | undefined;
    const message = data?.message ?? err.message ?? 'Request failed';
    return Promise.reject(new Error(message));
  }
);

import { apiClient } from './client';
import type { AuthSuccessResponse, LoginRequest, RegisterRequest } from '../types/auth';

export async function login(payload: LoginRequest): Promise<AuthSuccessResponse> {
  const res = await apiClient.post<AuthSuccessResponse>('/api/auth/login', payload);
  return res.data;
}

export async function register(payload: RegisterRequest): Promise<AuthSuccessResponse> {
  const res = await apiClient.post<AuthSuccessResponse>('/api/auth/register', payload);
  return res.data;
}

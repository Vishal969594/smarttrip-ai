import { apiClient } from './client';
import type { UserDashboardResponse } from '../types/userDashboard';

export async function fetchUserDashboard(): Promise<UserDashboardResponse> {
  const res = await apiClient.get<UserDashboardResponse>('/api/user/dashboard');
  return res.data;
}

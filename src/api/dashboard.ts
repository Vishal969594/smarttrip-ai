import { apiClient } from './client';
import type { DashboardResponse } from '../types/dashboard';

export async function fetchDashboard(): Promise<DashboardResponse> {
  const res = await apiClient.get<DashboardResponse>('/api/dashboard');
  return res.data;
}

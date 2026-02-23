import { apiClient } from './client';
import type { AdminDashboardResponse } from '../types/admin';

export async function getAdminDashboard(): Promise<AdminDashboardResponse> {
  const res = await apiClient.get<AdminDashboardResponse>('/api/admin/dashboard');
  return res.data;
}

import { useState } from 'react';
import { getAdminDashboard } from '../api/admin';
import type { AdminDashboardResponse } from '../types/admin';

export function useAdminDashboard() {
  const [data, setData] = useState<AdminDashboardResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function reload() {
    setLoading(true);
    setError(null);
    try {
      const res = await getAdminDashboard();
      setData(res);
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Failed to load admin dashboard';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return { data, error, loading, reload };
}

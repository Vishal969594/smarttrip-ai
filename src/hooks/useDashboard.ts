import { useEffect, useMemo, useState } from 'react';
import { fetchDashboard } from '../api/dashboard';
import type { DashboardResponse } from '../types/dashboard';

type LoadState =
  | { status: 'idle' | 'loading' }
  | { status: 'success'; data: DashboardResponse }
  | { status: 'error'; error: string };

export function useDashboard() {
  const [state, setState] = useState<LoadState>({ status: 'idle' });

  useEffect(() => {
    let alive = true;
    setState({ status: 'loading' });

    fetchDashboard()
      .then((data) => {
        if (!alive) return;
        setState({ status: 'success', data });
      })
      .catch((err: unknown) => {
        if (!alive) return;
        const message = err instanceof Error ? err.message : 'Failed to load dashboard';
        setState({ status: 'error', error: message });
      });

    return () => {
      alive = false;
    };
  }, []);

  return useMemo(() => state, [state]);
}

import { useEffect, useMemo, useState } from 'react';
import { fetchUserDashboard } from '../api/userDashboard';
import type { UserDashboardResponse } from '../types/userDashboard';

type LoadState =
  | { status: 'idle' | 'loading' }
  | { status: 'success'; data: UserDashboardResponse }
  | { status: 'error'; error: string };

export function useUserDashboard() {
  const [state, setState] = useState<LoadState>({ status: 'idle' });

  useEffect(() => {
    let alive = true;
    setState({ status: 'loading' });

    fetchUserDashboard()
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

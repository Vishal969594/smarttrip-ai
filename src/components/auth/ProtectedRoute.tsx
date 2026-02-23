import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getToken, isTokenExpired } from '../../utils/authToken';

export type UserRole = 'admin' | 'user' | null;

export interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
  fallbackPath?: string;
}

export default function ProtectedRoute({
  children,
  requiredRole = null,
  fallbackPath = '/auth'
}: ProtectedRouteProps) {
  const [isVerifying, setIsVerifying] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const location = useLocation();

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setIsVerifying(false);
      return;
    }

    if (isTokenExpired(token)) {
      localStorage.removeItem('smarttrip_jwt');
      setIsVerifying(false);
      return;
    }

    // In a real app, decode JWT to get role
    // For demo, we'll simulate role from token payload
    const payload = JSON.parse(atob(token.split('.')[1] ?? '{}'));
    const role: UserRole = payload.role ?? 'user';
    setUserRole(role);
    setIsAuthenticated(true);
    setIsVerifying(false);
  }, []);

  if (isVerifying) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-300">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-white/15 border-t-indigo-400/90" />
          <p className="text-sm">Verifying authentication…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={fallbackPath} replace state={{ from: location.pathname }} />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-300">
        <div className="text-center">
          <h2 className="text-xl font-semibold">Access Denied</h2>
          <p className="mt-2 text-sm">
            You do not have permission to view this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

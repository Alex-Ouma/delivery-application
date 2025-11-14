import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthContext } from '../providers/AuthProvider';

export function ProtectedRoute() {
  const { accessToken } = useAuthContext();
  const location = useLocation();

  if (!accessToken) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const ProtectedRoute = ({ allowedRoles = [], redirectTo = '/login' }) => {
  const { token, user } = useAuth();

  if (!token) {
    return <Navigate to={redirectTo} replace />;
  }

  if (allowedRoles.length > 0) {
    const role = (user?.role || '').toLowerCase();
    const allowed = allowedRoles.map((entry) => entry.toLowerCase());
    if (!allowed.includes(role)) {
      return <Navigate to="/uploads" replace />;
    }
  }

  return <Outlet />;
};

export default ProtectedRoute;

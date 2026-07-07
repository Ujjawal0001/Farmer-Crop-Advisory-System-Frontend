// =============================================================================
// ProtectedRoute.jsx - Auth guard wrapper for protected routes
// Redirects unauthenticated users to /login, shows loader while checking auth
// =============================================================================

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // Show loader while auth state is being determined
  if (loading) return <Loader />;

  // Redirect to login if not authenticated
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  // Render the protected content
  return children;
};

export default ProtectedRoute;

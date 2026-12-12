import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <div className="p-8 text-center">Checking session…</div>;
  if (!token) return <Navigate to="/login" replace />;
  return children;
}
export default ProtectedRoute;
import { Navigate } from 'react-router-dom';
import { useCartStore } from './store';

function AuthGuard({ children }) {
  const isAuthenticated = useCartStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default AuthGuard;
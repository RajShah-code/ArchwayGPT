import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../context/authStore';

/** Only signed-in users. Others go to /login and come back afterwards. */
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
};

/** Only signed-out users: login and signup redirect to the chat when signed in. */
export const GuestRoute = ({ children }) => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (isAuthenticated) {
    return <Navigate to="/chat" replace />;
  }
  return children;
};

export default ProtectedRoute;

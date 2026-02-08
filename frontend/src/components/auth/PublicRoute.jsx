import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const PublicRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  // Already logged in → go to feed
  if (user) {
    return <Navigate to="/feed" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;

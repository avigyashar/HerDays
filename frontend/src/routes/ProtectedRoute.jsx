import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (user.role === "user" && !user.avatar_path && location.pathname !== "/add-picture")
    return <Navigate to="/add-picture" replace />;
  return <Outlet />;
}

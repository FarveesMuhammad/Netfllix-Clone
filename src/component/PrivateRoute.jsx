import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { currentUser, loading } = useAuth();

  console.log("PrivateRoute check:", { currentUser, loading });

  if (loading) {
    return null;
  }

  return currentUser ? children : <Navigate to="/" replace />;
}
 
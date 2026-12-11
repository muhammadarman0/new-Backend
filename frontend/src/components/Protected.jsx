import { Navigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { useAuth } from "../AuthContext";

export default function Protected({ admin, children }) {
  const { loading, isAdmin } = useAuth();
  if (!localStorage.getItem("token")) return <Navigate to="/login" replace />;
  if (loading) return <div className="p-16 text-center"><CircularProgress /></div>;
  if (admin && !isAdmin) return <Navigate to="/" replace />;
  return children;
}

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "../utils/roles.js";

export default function ProtectedRoute({ role }){
    const { user, loading } = useAuth();

    if(loading) return <p className="p-8 text-muted">Chargement…</p>;
    if (!user) return <Navigate to="/login" replace />;
    if (role && user.role !== role) return <Navigate to={homePathFor(user.role)} replace />;
    return <Outlet />;
}

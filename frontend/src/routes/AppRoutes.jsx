import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AppShell from "../components/layout/AppShell.jsx";
import Login from "../pages/auth/Login.jsx";
import ClientHome from "../pages/client/ClientHome.jsx";
import TechnicienHome from "../pages/technicien/TechnicienHome.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "../utils/roles.js";

const clientLinks = [{ to: "/client", label: "Accueil" }];
const technicienLinks = [{ to: "/technicien", label: "Accueil" }];

function RoleRedirect(){
    const { user, loading } = useAuth();
    if(loading) return null;
    return <Navigate to={user ? homePathFor(user.role) : "/login"} replace />;
}

export default function AppRoutes() {
    return (
        <Routes>
        <Route path="/" element={<RoleRedirect />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute role="client" />}>
            <Route path="/client" element={<AppShell space="Client" links={clientLinks} />}>
            <Route index element={<ClientHome />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute role="technicien" />}>
            <Route path="/technicien" element={<AppShell space="Technicien" links={technicienLinks} />}>
            <Route index element={<TechnicienHome />} />
            </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}
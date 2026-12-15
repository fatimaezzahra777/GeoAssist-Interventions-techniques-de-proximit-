import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AppShell from "../components/layout/AppShell.jsx";
import Login from "../pages/auth/Login.jsx";
import ClientHome from "../pages/client/ClientHome.jsx";
import TechnicienHome from "../pages/technicien/TechnicienHome.jsx";
import TechnicienSearchPage from "../pages/technicien/technicienSearchPage.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "../utils/roles.js";
import SitesPage from "../pages/client/SitesPage.jsx";
import SiteCreatePage from "../pages/client/SiteCreatePage.jsx";
import SiteEditPage from "../pages/client/SiteEditPage.jsx";
import InterventionCreatePage from "../pages/client/InterventionCreatePage.jsx";
import InterventionDetailPage from "../pages/shared/InterventionDetailPage.jsx";
import InterventionsPage from "../pages/client/InterventionPage.jsx";
import MissionsPage from "../pages/technicien/MissionPage.jsx";
import StatistiquesPage from "../pages/client/StatistiquesPage.jsx";

const clientLinks = [
    { to: "/client", label: "Accueil" },
    { to: "/client/sites", label: "Mes sites" },
    { to: "/client/interventions", label: "Mes interventions" },
    { to: "/client/statistiques", label: "Statistiques" },
];
const technicienLinks = [
    { to: "/technicien", label: "Accueil", end: true },
    { to: "/technicien/recherche", label: "Rechercher" },
    { to: "/technicien/missions", label: "Mes missions" },
];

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
                <Route path="sites" element={<SitesPage />} />
                <Route path="sites/nouveau" element={<SiteCreatePage />} />
                <Route path="sites/:id/modifier" element={<SiteEditPage />} />
                <Route path="interventions" element={<InterventionsPage />} />
                <Route path="interventions/nouveau" element={<InterventionCreatePage />} />
                <Route path="interventions/:id" element={<InterventionDetailPage />} />
                <Route path="statistiques" element={<StatistiquesPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute role="technicien" />}>
            <Route path="/technicien" element={<AppShell space="Technicien" links={technicienLinks} />}>
                <Route index element={<TechnicienHome />} />
                <Route path="recherche" element={<TechnicienSearchPage />} />
                <Route path="missions" element={<MissionsPage />} />
                <Route path="missions/:id" element={<InterventionDetailPage />} />
            </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}


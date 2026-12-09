import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Logo from "../common/Logo.jsx";
import Button from "../common/Button.jsx";

export default function AppShell({ space, links = [] }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="hidden rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand sm:block">
            Espace {space}
          </span>
        </div>

        <nav className="hidden gap-8 text-sm font-medium md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              className={({ isActive }) =>
                `border-b-2 pb-1 transition ${
                  isActive ? "border-brand text-ink" : "border-transparent text-muted hover:text-ink"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-muted sm:block">{user?.nom}</span>
          <Button variant="outline" onClick={logout} className="px-5 py-2">
            Déconnexion
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pb-16">
        <Outlet />
      </main>
    </div>
  );
}
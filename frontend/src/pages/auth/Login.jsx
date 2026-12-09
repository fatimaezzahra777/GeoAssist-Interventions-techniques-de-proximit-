import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { homePathFor } from "../../utils/roles.js";
import Logo from "../../components/common/Logo.jsx";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Button from "../../components/common/Button.jsx";
import Field from "../../components/common/Field.jsx";

const STEPS = [
  ["01", "Localisez", "Placez votre site sur la carte."],
  ["02", "Prenez en charge", "Le technicien le plus proche intervient."],
  ["03", "Clôturez", "Suivez chaque étape jusqu'à la résolution."],
];

export default function Login() {
    const { user, loading, login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [motDePasse, setMotDePasse] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    if(!loading && user) return <Navigate to={homePathFor(user.role)} replace />;

    const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const logged = await login(email, motDePasse);
      navigate(homePathFor(logged.role), { replace: true });
    } catch (err) {
        console.error(err);
      setError(
        err.response?.data?.message ||
          "Serveur injoignable. Vérifiez que l'API est démarrée."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream p-4 sm:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-6 lg:grid-cols-2">
        <main className="flex flex-col justify-between px-2 py-4 sm:px-6">
          <Logo />

          <div className="py-10">
            <Eyebrow>Espace sécurisé</Eyebrow>
            <h1 className="mt-6 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-7xl">
              Intervenez
              <br />
              au plus
              <br />
              <span className="text-brand">près</span>.
            </h1>
            <p className="mt-5 max-w-md text-muted">
              Connectez-vous pour localiser, prendre en charge et suivre les interventions
              techniques de proximité.
            </p>

            <form onSubmit={onSubmit} noValidate className="mt-9 max-w-md space-y-5">
              {error && (
                <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              <Field
                label="E-mail"
                id="email"
                type="email"
                autoComplete="email"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Field
                label="Mot de passe"
                id="motDePasse"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={motDePasse}
                onChange={(e) => setMotDePasse(e.target.value)}
                required
              >
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted hover:text-ink"
                >
                  {showPassword ? "Masquer" : "Afficher"}
                </button>
              </Field>

              <Button type="submit" arrow disabled={busy || !email || !motDePasse} className="w-full sm:w-auto">
                {busy ? "Connexion…" : "Se connecter"}
              </Button>
            </form>
          </div>

          <p className="text-xs text-muted">© 2026 GeoAssist. Tous droits réservés.</p>
        </main>


        <aside className="relative hidden overflow-hidden rounded-[2rem] bg-ink p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle_at_40%_40%,#ff7a3d_0%,#ff5b14_45%,transparent_70%)] blur-md" />
          <div className="pointer-events-none absolute -bottom-40 -right-32 h-80 w-80 rounded-full border-[22px] border-brand/70 blur-[3px]" />
          <div className="pointer-events-none absolute -bottom-32 -right-24 h-64 w-64 rounded-full border-[10px] border-white/10" />

          <p className="relative text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
            Comment ça marche
          </p>

          <div className="relative">
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
              Un processus simple.
              <br />
              Un vrai <span className="text-brand">impact</span>.
            </h2>
            <ol className="mt-10 space-y-6">
              {STEPS.map(([n, title, text]) => (
                <li key={n} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-xs font-semibold">
                    {n}
                  </span>
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-white/60">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
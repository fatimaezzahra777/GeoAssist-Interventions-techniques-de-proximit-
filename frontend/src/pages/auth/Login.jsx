import { useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import Alert from "../../components/common/Alert.jsx";
import Button from "../../components/common/Button.jsx";
import Field from "../../components/common/Field.jsx";
import Logo from "../../components/common/Logo.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { homePathFor } from "../../utils/roles.js";

export default function Login() {
  const { user, loading, login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && user) return <Navigate to={homePathFor(user.role)} replace />;

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const loggedInUser = await login(email, motDePasse);
      navigate(homePathFor(loggedInUser.role), { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Serveur injoignable. Vérifiez que l'API est démarrée.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream p-4">
      <section className="w-full max-w-md rounded-md border border-line bg-white p-6 sm:p-8">
        <Logo className="mb-8" />
        <h1 className="mb-6 text-2xl font-semibold">Connexion</h1>
        <form onSubmit={submit} className="space-y-5">
          {searchParams.get("expired") === "1" && <Alert>Session expirée. Reconnectez-vous.</Alert>}
          {error && <Alert variant="error">{error}</Alert>}
          <Field
            label="E-mail"
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <Field
            label="Mot de passe"
            id="motDePasse"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={motDePasse}
            onChange={(event) => setMotDePasse(event.target.value)}
            required
          >
            <button
              type="button"
              onClick={() => setShowPassword((shown) => !shown)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted"
            >
              {showPassword ? "Masquer" : "Afficher"}
            </button>
          </Field>
          <Button type="submit" disabled={busy || !email || !motDePasse} className="w-full">
            {busy ? "Connexion…" : "Se connecter"}
          </Button>
        </form>
      </section>
    </main>
  );
}

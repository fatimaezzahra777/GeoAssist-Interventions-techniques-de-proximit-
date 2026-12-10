import { useAuth } from "../../context/AuthContext.jsx";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";

export default function ClientHome() {
  const { user } = useAuth();
  return (
    <section className="pt-6">
      <Eyebrow>Tableau de bord</Eyebrow>
      <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Bonjour, <span className="text-brand">{user?.nom}</span>.
      </h1>
      <p className="mt-3 max-w-xl text-muted">
        Gérez vos sites, signalez une panne et suivez vos interventions.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/client/interventions/nouveau" arrow>Signaler une panne</ButtonLink>
        <ButtonLink variant="outline" to="/client/interventions">Mes interventions</ButtonLink>
        <ButtonLink variant="outline" to="/client/sites">Mes sites</ButtonLink>
      </div>
    </section>
  );
}
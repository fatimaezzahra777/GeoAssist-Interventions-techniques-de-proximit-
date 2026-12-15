import { useAuth } from "../../context/AuthContext.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";

export default function ClientHome() {
  const { user } = useAuth();
  return (
    <section className="pt-6">
      <h1 className="text-2xl font-semibold">Accueil client · {user?.nom}</h1>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink to="/client/interventions/nouveau">Signaler une panne</ButtonLink>
        <ButtonLink variant="outline" to="/client/interventions">Mes interventions</ButtonLink>
        <ButtonLink variant="outline" to="/client/sites">Mes sites</ButtonLink>
        <ButtonLink variant="outline" to="/client/statistiques">Statistiques</ButtonLink>
      </div>
    </section>
  );
}

import { useAuth } from "../../context/AuthContext.jsx";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Card from "../../components/common/Card.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";
import AvailabilityCard from "../../components/technicien/AvailabilityCard.jsx";
import PositionCard from "../../components/technicien/PositionCard.jsx";

export default function TechnicienHome() {
  const { user } = useAuth();
  const ready = user.disponible && Boolean(user.localisation);

  return (
    <section className="pt-6">
      <Eyebrow>Espace terrain</Eyebrow>
      <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Bonjour, <span className="text-brand">{user.nom}</span>.
      </h1>
      <p className="mt-3 max-w-xl text-muted">
        Déclarez votre disponibilité, enregistrez votre position, puis cherchez les interventions proches.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <AvailabilityCard />
          <Card title="Rechercher">
            <p className="mb-4 text-sm text-muted">
              {ready
                ? "Vous êtes prêt : disponible et localisé."
                : "Il vous faut être disponible et avoir enregistré votre position."}
            </p>
            <ButtonLink to="/technicien/recherche" arrow>
              Chercher une intervention
            </ButtonLink>
          </Card>
        </div>
        <div className="lg:col-span-3">
          <PositionCard />
        </div>
      </div>
    </section>
  );
}
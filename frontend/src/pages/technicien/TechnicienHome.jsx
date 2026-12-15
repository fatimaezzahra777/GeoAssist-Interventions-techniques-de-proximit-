import { useAuth } from "../../context/AuthContext.jsx";
import Card from "../../components/common/Card.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";
import AvailabilityCard from "../../components/technicien/AvailabilityCard.jsx";
import PositionCard from "../../components/technicien/PositionCard.jsx";
import StatusBadge from "../../components/interventions/StatusBadge.jsx";
import { useActiveMission } from "../../hooks/useActiveMission.js";

export default function TechnicienHome() {
  const { user } = useAuth();
  const { active } = useActiveMission();
  return (
    <section className="pt-6">
      <h1 className="text-2xl font-semibold">Espace technicien · {user.nom}</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <AvailabilityCard />
          {active && (
            <Card title="Ma mission">
              <div className="space-y-3">
                <StatusBadge statut={active.statut} />
                <p className="font-bold leading-tight">{active.titre}</p>
                <p className="text-sm text-muted">{active.site?.nom} · {active.secteur?.code}</p>
                <ButtonLink to={`/technicien/missions/${active._id}`}>
                  Voir la mission
                </ButtonLink>
              </div>
            </Card>
          )}
          <Card title="Rechercher">
            <ButtonLink to="/technicien/recherche">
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

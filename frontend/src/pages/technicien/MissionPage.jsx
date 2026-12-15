import { useSearchParams } from "react-router-dom";
import { getInterventions } from "../../api/interventionApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import { STATUT, STATUT_OPTIONS } from "../../utils/statuts.js";
import Alert from "../../components/common/Alert.jsx";
import Button, { ButtonLink } from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import SelectField from "../../components/common/SelectField.jsx";
import InterventionRow from "../../components/interventions/InterventionRow.jsx";

const isActive = (m) => m.statut === STATUT.AFFECTEE || m.statut === STATUT.EN_COURS;

export default function MissionsPage() {
  const [params, setParams] = useSearchParams();
  const statut = params.get("statut") ?? "";

  const { data, loading, error, reload } = useAsync(() => getInterventions({ statut }), [statut]);
  const missions = data ? [...data].sort((a, b) => Number(isActive(b)) - Number(isActive(a))) : null;

  const setFilter = (e) => {
    const next = new URLSearchParams(params);
    if (e.target.value) next.set("statut", e.target.value);
    else next.delete("statut");
    setParams(next, { replace: true });
  };

  return (
    <section className="pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Mes missions</h1>
        </div>
        <ButtonLink to="/technicien/recherche">
          Chercher une intervention
        </ButtonLink>
      </div>

      <div className="mt-8 flex flex-wrap items-end gap-4">
        <SelectField label="Statut" id="filtre-statut" value={statut} onChange={setFilter} className="w-full sm:w-56">
          <option value="">Tous les statuts</option>
          {STATUT_OPTIONS.filter(([v]) => v !== STATUT.A_PRENDRE).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </SelectField>
        {statut && (
          <Button variant="outline" onClick={() => setParams({}, { replace: true })} className="px-5 py-3">
            Réinitialiser
          </Button>
        )}
      </div>

      <div className="mt-6 space-y-3">
        {error && (
          <Alert variant="error">
            <span>{error}</span>{" "}
            <button type="button" onClick={reload} className="font-semibold underline">Réessayer</button>
          </Alert>
        )}

        {loading && !missions && [0, 1].map((i) => <div key={i} className="h-28 animate-pulse rounded-lg bg-white/70" />)}

        {missions && missions.length === 0 && !error && (
          statut ? (
            <EmptyState title="Aucun résultat" />
          ) : (
            <EmptyState title="Aucune mission">
              <ButtonLink to="/technicien/recherche">Chercher une intervention</ButtonLink>
            </EmptyState>
          )
        )}

        {missions && missions.length > 0 && (
          <div className={`space-y-3 transition-opacity ${loading ? "opacity-60" : ""}`}>
            {missions.map((m) => (
              <InterventionRow key={m._id} intervention={m} basePath="/technicien/missions" mode="technicien" highlight={isActive(m)} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

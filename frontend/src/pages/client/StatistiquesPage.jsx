import { useSearchParams } from "react-router-dom";
import { getStatsSecteurs } from "../../api/statistiquesApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import { formatMinutes } from "../../utils/dates.js";
import Alert from "../../components/common/Alert.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import Field from "../../components/common/Field.jsx";
import StatCard from "../../components/stats/StatCard.jsx";
import SecteurStatRow from "../../components/stats/SecteurStatRow.jsx";

export default function StatistiquesPage() {
  const [params, setParams] = useSearchParams();
  const debut = params.get("debut") ?? "";
  const fin = params.get("fin") ?? "";
  const periodError = debut && fin && debut > fin ? "La date de début doit précéder la date de fin." : "";

  const { data, loading, error, reload } = useAsync(
    () => (periodError ? Promise.resolve(null) : getStatsSecteurs({ debut, fin })),
    [debut, fin]
  );

  const apply = (next) => {
    const p = new URLSearchParams();
    if (next.debut) p.set("debut", next.debut);
    if (next.fin) p.set("fin", next.fin);
    setParams(p, { replace: true });
  };
  const setDate = (key) => (e) => apply({ debut, fin, [key]: e.target.value });

  return (
    <section className="pt-6">
      <h1 className="text-2xl font-semibold">Statistiques</h1>

      <div className="mt-8 rounded-lg border border-line bg-white p-6">
        <div className="flex flex-wrap items-end gap-4">
          <Field label="Du" id="debut" type="date" value={debut} max={fin || undefined} onChange={setDate("debut")} className="w-full sm:w-48" />
          <Field label="Au" id="fin" type="date" value={fin} min={debut || undefined} onChange={setDate("fin")} className="w-full sm:w-48" />
        </div>
      </div>

      <div className="mt-6 space-y-6">
        {periodError && <Alert variant="error">{periodError}</Alert>}
        {error && (
          <Alert variant="error">
            <span>{error}</span>{" "}
            <button type="button" onClick={reload} className="font-semibold underline">Réessayer</button>
          </Alert>
        )}

        {loading && !data && (
          <div className="grid gap-4 sm:grid-cols-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-32 animate-pulse rounded-lg bg-white/70" />)}
          </div>
        )}

        {data && data.totaux.total === 0 && (
          <EmptyState title="Aucune intervention sur cette période">
            <ButtonLink to="/client/interventions/nouveau">Signaler une panne</ButtonLink>
          </EmptyState>
        )}

        {data && data.totaux.total > 0 && (
          <div className={`space-y-6 transition-opacity ${loading ? "opacity-60" : ""}`}>
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard label="Interventions" value={data.totaux.total} />
              <StatCard label="Terminées" value={data.totaux.terminees} />
              <StatCard
                label="Délai moyen"
                value={formatMinutes(data.totaux.delaiMoyenMin)}
              />
            </div>

            <div>
              <h2 className="mb-3 text-lg font-bold">Par secteur</h2>
              <div className="space-y-3">
                {data.secteurs.map((s) => (
                  <SecteurStatRow key={s.secteurId} stat={s} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getIntervention } from "../../api/interventionApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { formDateTime, formatDuration } from "../../utils/dates.js";
import Alert from "../../components/common/Alert.jsx";
import Card from "../../components/common/Card.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";
import StatusBadge from "../../components/interventions/StatusBadge.jsx";
import NoteForm from "../../components/interventions/NoteForm.jsx";
import { STATUT } from "../../utils/statuts.js";
import Journal from "../../components/interventions/Journal.jsx";
import MissionActions from "../../components/technicien/MissionActions.jsx";
import MapView from "../../components/map/MapView.jsx";

function InfoRow({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
      <dd className="mt-1 text-sm font-medium">{children}</dd>
    </div>
  );
}

export default function InterventionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const isTech = user.role === "technicien";

  const { data: it, loading, error, reload } = useAsync(() => getIntervention(id), [id]);

  const [flash, setFlash] = useState(location.state?.flash);
  useEffect(() => {
    if (location.state?.flash) navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state?.flash, navigate]);

  const [problem, setProblem] = useState("");

  const handleActionDone = (message) => {
    setFlash(message ?? "");
    setProblem("");
    reload();
  };

  const handleNoteConflict = (message) => {
    setFlash("");
    setProblem(message);
    reload();
  };

  return (
    <section className="pt-6">
      <ButtonLink
        variant="outline"
        to={isTech ? "/technicien/missions" : "/client/interventions"}
        className="px-5 py-2"
      >
        {isTech ? "← Mes missions" : "← Mes interventions"}
      </ButtonLink>

      <div className="mt-6 space-y-4">
        {flash && <Alert variant="success">{flash}</Alert>}
        {problem && <Alert variant="error">{problem}</Alert>}
        {error && <Alert variant="error">{error}</Alert>}
      </div>

      {loading && !it && <div className="mt-6 h-96 animate-pulse rounded-lg bg-white/70" />}

      {it && (
        <>
          <div className="mt-6">
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <h1 className="text-2xl font-semibold">{it.titre}</h1>
              <StatusBadge statut={it.statut} />
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              {isTech && <MissionActions intervention={it} onDone={handleActionDone} />}

              <Card title="Description">
                <p className="whitespace-pre-line text-sm leading-relaxed text-ink/80">{it.description}</p>
              </Card>

              <Card title="Journal">
                <Journal entries={it.historique} />
              </Card>

              <Card title="Notes">
                {it.notes?.length ? (
                  <ul className="space-y-4">
                    {it.notes.map((n, i) => (
                      <li key={i} className="rounded-md bg-cream px-4 py-3">
                        <p className="whitespace-pre-line text-sm">{n.texte}</p>
                        <p className="mt-1 text-xs text-muted">
                          {n.auteur?.nom} ({n.auteur?.role === "technicien" ? "technicien" : "client"}) · {formDateTime(n.date)}
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted">Aucune note.</p>
                )}

                {it.statut !== STATUT.TERMINEE && (
                  <NoteForm interventionId={it._id} onSaved={() => handleActionDone("Note ajoutée.")} onConflict={handleNoteConflict} />
                )}
              </Card>
            </div>

            <div className="space-y-6">
              <Card title="Informations">
                <dl className="space-y-4">
                  <InfoRow label="Site">{it.site?.nom}<span className="block font-normal text-muted">{it.site?.adresse}</span></InfoRow>
                  <InfoRow label="Secteur">{it.secteur?.code} · {it.secteur?.libelle}</InfoRow>
                  {isTech && <InfoRow label="Client">{it.client?.nom}</InfoRow>}
                  <InfoRow label="Signalée le">{formDateTime(it.dateCreation)}</InfoRow>
                  <InfoRow label="Technicien">{it.technicien?.nom ?? "Pas encore pris en charge"}</InfoRow>
                  {it.dateCloture && (
                    <>
                      <InfoRow label="Clôturée le">{formDateTime(it.dateCloture)}</InfoRow>
                      <InfoRow label="Délai de résolution">{formatDuration(it.dateCreation, it.dateCloture)}</InfoRow>
                    </>
                  )}
                </dl>
              </Card>

              {it.site?.localisation && (
                <MapView
                  className="h-64"
                  markers={[{ id: it.site._id ?? it._id, position: it.site.localisation.coordinates, label: it.site.nom }]}
                  fit={[it.site.localisation.coordinates]}
                />
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

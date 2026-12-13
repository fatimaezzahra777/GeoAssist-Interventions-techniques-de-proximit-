import { useState } from "react";
import { changerStatut } from "../../api/interventionsApi.js";
import { getErrorMessage } from "../../utils/errors.js";
import { STATUT } from "../../utils/statuts.js";
import Card from "../common/Card.jsx";
import Alert from "../common/Alert.jsx";
import Button, { ButtonLink } from "../common/Button.jsx";

export default function MissionActions({ intervention, onDone }) {
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  const run = async (statut, message) => {
    setBusy(true);
    setError("");
    try {
      await changerStatut(intervention._id, statut);
      setConfirming(false);
      onDone(message);
    } catch (err) {
      setError(getErrorMessage(err));
      setConfirming(false);
      onDone(null);
    } finally {
      setBusy(false);
    }
  };

  const { statut } = intervention;

  return (
    <Card title="Ma mission">
      <div className="space-y-4">
        {error && <Alert variant="error">{error}</Alert>}

        {statut === STATUT.AFFECTEE && (
          <>
            <p className="text-sm text-muted">
              Cette intervention vous est affectée. Démarrez-la quand vous êtes sur place.
            </p>
            <Button arrow disabled={busy} onClick={() => run(STATUT.EN_COURS, "Intervention démarrée.")}>
              {busy ? "Démarrage…" : "Démarrer l'intervention"}
            </Button>
          </>
        )}

        {statut === STATUT.EN_COURS && !confirming && (
          <>
            <p className="text-sm text-muted">
              Intervention en cours. Terminez-la une fois le travail fini.
            </p>
            <Button variant="dark" onClick={() => setConfirming(true)}>
              Terminer l'intervention
            </Button>
          </>
        )}

        {statut === STATUT.EN_COURS && confirming && (
          <div className="space-y-3 rounded-2xl border border-brand/40 bg-brand/5 p-4">
            <p className="text-sm font-semibold">Clôturer cette intervention ?</p>
            <p className="text-sm text-muted">
              La clôture est définitive : elle ne peut pas être rouverte. Vous serez libre de prendre une nouvelle mission.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                disabled={busy}
                onClick={() => run(STATUT.TERMINEE, "Intervention terminée. Vous pouvez prendre une nouvelle mission.")}
              >
                {busy ? "Clôture…" : "Oui, terminer"}
              </Button>
              <Button variant="outline" disabled={busy} onClick={() => setConfirming(false)}>
                Annuler
              </Button>
            </div>
          </div>
        )}

        {statut === STATUT.TERMINEE && (
          <>
            <p className="text-sm text-muted">Cette intervention est clôturée.</p>
            <ButtonLink to="/technicien/recherche" arrow>
              Chercher une nouvelle intervention
            </ButtonLink>
          </>
        )}
      </div>
    </Card>
  );
}
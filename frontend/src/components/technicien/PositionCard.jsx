import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { updatePosition } from "../../api/technicienApi.jsx";
import { getErrorMessage } from "../../utils/errors.js";
import { formatCoords, toPoint } from "../../utils/geo.js";
import { formDateTime } from "../../utils/dates.js";
import Card from "../common/Card.jsx";
import Alert from "../common/Alert.jsx";
import Button from "../common/Button.jsx";
import MapView from "../map/MapView.jsx";

const GEO_MESSAGES = {
  1: "Le navigateur a refusé l'accès à votre position.",
  2: "Votre position est indisponible.",
  3: "La localisation a pris trop de temps.",
};

export default function PositionCard() {
  const { user, updateUser } = useAuth();
  const saved = user.localisation?.coordinates ?? null;

  const [manual, setManual] = useState(false); 
  const [draft, setDraft] = useState(null);
  const [locating, setLocating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const busy = locating || saving;

  const save = async (point) => {
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      updateUser(await updatePosition(toPoint(point)));
      setManual(false);
      setDraft(null);
      setInfo("");
      setSuccess("Position enregistrée.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const locate = () => {
    setError("");
    setSuccess("");
    setInfo("");

    if (!navigator.geolocation) {
      setManual(true);
      setInfo("La géolocalisation n'est pas disponible sur ce navigateur. Placez votre position sur la carte.");
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        setLocating(false);
        await save([coords.longitude, coords.latitude]); 
      },
      (err) => {
        setLocating(false);
        setManual(true);
        setInfo(`${GEO_MESSAGES[err.code] ?? "Géolocalisation impossible."} Placez votre position sur la carte.`);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const cancelManual = () => {
    setManual(false);
    setDraft(null);
    setInfo("");
  };

  return (
    <Card title="Ma position">
      <div className="space-y-4">
        {success && <Alert variant="success">{success}</Alert>}
        {error && <Alert variant="error">{error}</Alert>}
        {info && <Alert>{info}</Alert>}

        <div>
          {saved ? (
            <>
              <p className="font-semibold">{formatCoords(saved)}</p>
              <p className="text-sm text-muted">Dernière mise à jour : {formDateTime(user.positionMajLe)}</p>
            </>
          ) : (
            <p className="text-sm text-muted">Aucune position enregistrée pour l'instant.</p>
          )}
        </div>

        <MapView
          className="h-72"
          picked={draft ?? saved}
          onPick={manual ? setDraft : undefined}
          fit={saved ? [saved] : []}
        />

        {manual ? (
          <div className="space-y-3">
            <p className="text-sm text-muted">
              {draft ? `Point choisi : ${formatCoords(draft)}` : "Cliquez sur la carte pour choisir votre position."}
            </p>
            <div className="flex flex-wrap gap-3">
              <Button disabled={!draft || busy} onClick={() => save(draft)}>
                {saving ? "Enregistrement…" : "Enregistrer cette position"}
              </Button>
              <Button variant="outline" onClick={cancelManual} disabled={busy}>
                Annuler
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Button onClick={locate} disabled={busy}>
              {locating ? "Localisation…" : "Utiliser ma position"}
            </Button>
            <Button variant="outline" onClick={() => setManual(true)} disabled={busy}>
              Placer sur la carte
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
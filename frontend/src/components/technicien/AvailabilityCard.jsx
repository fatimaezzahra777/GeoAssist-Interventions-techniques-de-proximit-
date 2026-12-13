import { useState } from "react";
import { useAuth } from "../../context/AuthContext.jsx";
import { setDisponibilite } from "../../api/technicienApi.jsx";
import { getErrorMessage } from "../../utils/errors.js";
import Card from "../common/Card.jsx";
import Alert from "../common/Alert.jsx";
import Switch from "../common/Switch.jsx";

export default function AvailabilityCard() {
  const { user, updateUser } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const changeAvailability = async (disponible) => {
    setBusy(true);
    setError("");
    setSuccess("");
    try {
      const updated = await setDisponibilite(disponible);
      updateUser(updated);
      setSuccess(disponible ? "Vous êtes disponible." : "Vous êtes indisponible.");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card title="Ma disponibilité">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-semibold">{user?.disponible ? "Disponible" : "Indisponible"}</p>
          <p className="mt-1 text-sm text-muted">
            {user?.disponible
              ? "Vous pouvez rechercher des interventions proches."
              : "Activez votre disponibilité pour recevoir des interventions."}
          </p>
        </div>
        <Switch
          checked={Boolean(user?.disponible)}
          onChange={changeAvailability}
          disabled={busy}
          label="Changer ma disponibilité"
        />
      </div>
      {busy && <p className="mt-3 text-sm text-muted">Mise à jour…</p>}
      {error && <Alert className="mt-4" variant="error">{error}</Alert>}
      {success && <Alert className="mt-4" variant="success">{success}</Alert>}
    </Card>
  );
}

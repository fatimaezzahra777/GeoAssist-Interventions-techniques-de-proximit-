import { useState } from "react";
import Field from "../common/Field.jsx";
import SelectField from "../common/SelectField.jsx";
import Alert from "../common/Alert.jsx";
import Button from "../common/Button.jsx";
import MapView from "../map/MapView.jsx";
import { formatCoords, toPoint } from "../../utils/geo.js";

export default function SiteForm({ initial = null, secteurs, busy, error, submitLabel, onSubmit }) {
    const locked = Boolean(initial?.verrouille);
    const [nom, setNom] = useState(initial?.nom ?? "");
    const [adresse, setAdresse] = useState(initial?.adresse ?? "");
    const [secteur, setSecteur] = useState(initial?.secteur?._id ?? "");
    const [point, setPoint] = useState(initial ? initial.localisation.coordinates : null);
    const [errors, setErrors] = useState({});

    const validate = () => {
        const e = {};
        if (nom.trim().length < 2) e.nom = "Le nom doit contenir au moins 2 caractères.";
        if (adresse.trim().length < 3) e.adresse = "L'adresse doit contenir au moins 3 caractères.";
        if (!secteur) e.secteur = "Choisissez un secteur.";
        if (!point) e.point = "Cliquez sur la carte pour placer le site.";
        return e;
    };

    const handleSubmit = (ev) => {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        const base = { nom: nom.trim(), adresse: adresse.trim() };
        onSubmit(locked ? base : { ...base, secteur, localisation: toPoint(point) });
    };

    const change = (setter, key) => (ev) => {
        setter(ev.target.value);
        setErrors((e) => ({ ...e, [key]: undefined }));
    };

     const pick = (p) => {
        setPoint(p);
        setErrors((e) => ({ ...e, point: undefined }));
    };


  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-5">
        {error && <Alert variant="error">{error}</Alert>}
        {locked && (
          <Alert>
            Ce site a déjà reçu un signalement : son point et son secteur sont figés.
            Seuls le nom et l'adresse peuvent être modifiés.
          </Alert>
        )}

        <Field label="Nom du site" id="nom" value={nom} onChange={change(setNom, "nom")}
          placeholder="Ex. Entrepôt principal" error={errors.nom} />
        <Field label="Adresse" id="adresse" value={adresse} onChange={change(setAdresse, "adresse")}
          placeholder="Ex. 12 rue des Artisans" error={errors.adresse} />

        <SelectField label="Secteur" id="secteur" value={secteur} onChange={change(setSecteur, "secteur")}
          disabled={locked} error={errors.secteur}>
          <option value="">Choisir un secteur…</option>
          {secteurs.map((s) => (
            <option key={s._id} value={s._id}>
              {s.code} · {s.libelle}{s.actif ? "" : " (inactif)"}
            </option>
          ))}
        </SelectField>

        <Button type="submit" arrow disabled={busy}>
          {busy ? "Enregistrement…" : submitLabel}
        </Button>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium">Position du site</p>
        <MapView
          className="h-96"
          picked={point}
          onPick={locked ? undefined : pick}
          fit={initial ? [initial.localisation.coordinates] : []}
        />
        <p className={`mt-2 text-xs ${errors.point ? "text-red-600" : "text-muted"}`}>
          {errors.point ||
            (point
              ? formatCoords(point)
              : "Cliquez sur la carte pour placer le site.")}
        </p>
      </div>
    </form>
  );
}
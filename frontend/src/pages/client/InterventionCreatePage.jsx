import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { getSites } from "../../api/sitesApi.js";
import { createIntervention } from "../../api/interventionApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import { getErrorMessage } from "../../utils/errors.js";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Alert from "../../components/common/Alert.jsx";
import Button, { ButtonLink } from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import Field from "../../components/common/Field.jsx";
import SelectField from "../../components/common/SelectField.jsx";
import TextareaField from "../../components/common/TextareaField.jsx";
import MapView from "../../components/map/MapView.jsx";

export default function InterventionCreatePage(){
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const { data: sites, loading, error } = useAsync(getSites);

    const [site, setSite] = useState(params.get("site") ?? "");
    const [titre, setTitre] = useState("");
    const [description, setDescription] = useState("");
    const [errors, setErrors] = useState({});
    const [busy, setBusy] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const selected = sites?.find((s) => s._id === site);

    const change = (setter, key) => (e) => {
        setter(e.target.value);
        setErrors((er) => ({ ...er, [key]: undefined }));
    };

    const validate = () => {
        const e = {};
        if (!site) e.site = "Choisissez le site concerné.";
        else if (selected && !selected.secteur.actif) e.site = "Le secteur de ce site est inactif.";
        if (titre.trim().length < 3) e.titre = "Le titre doit contenir au moins 3 caractères.";
        if (description.trim().length < 5) e.description = "Décrivez la panne (au moins 5 caractères).";
        return e;
    };

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        const e = validate();
        setErrors(e);
        if (Object.keys(e).length > 0) return;

        setBusy(true);
        setSubmitError("");
        try {
            const created = await createIntervention({ titre: titre.trim(), description: description.trim(), site });
            navigate(`/client/interventions/${created._id}`, {
                state: { flash: "Signalement envoyé. Un technicien pourra le prendre en charge." },
        });
        } catch (err) {
            setSubmitError(getErrorMessage(err));
            setBusy(false);
        }
    };

    return (
    <section className="pt-6">
      <Eyebrow>Nouveau signalement</Eyebrow>
      <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Signalez une <span className="text-brand">panne</span>.
      </h1>

      <div className="mt-8">
        {loading && <div className="h-96 animate-pulse rounded-3xl bg-white/70" />}
        {error && <Alert variant="error">{error}</Alert>}

        {!loading && !error && sites.length === 0 && (
          <EmptyState title="Aucun site" text="Créez d'abord un site pour pouvoir signaler une panne.">
            <ButtonLink to="/client/sites/nouveau" arrow>Créer un site</ButtonLink>
          </EmptyState>
        )}

        {!loading && !error && sites.length > 0 && (
          <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              {submitError && <Alert variant="error">{submitError}</Alert>}

              <SelectField label="Site concerné" id="site" value={site} onChange={change(setSite, "site")} error={errors.site}>
                <option value="">Choisir un site…</option>
                {sites.map((s) => (
                  <option key={s._id} value={s._id} disabled={!s.secteur.actif}>
                    {s.nom} · {s.secteur.code}{s.secteur.actif ? "" : " (secteur inactif)"}
                  </option>
                ))}
              </SelectField>
              <Field label="Titre" id="titre" value={titre} onChange={change(setTitre, "titre")}
                placeholder="Ex. Climatisation en panne" error={errors.titre} />
              <TextareaField label="Description" id="description" value={description}
                onChange={change(setDescription, "description")} placeholder="Décrivez la panne, depuis quand, les symptômes…"
                error={errors.description} />
              <Button type="submit" arrow disabled={busy}>
                {busy ? "Envoi…" : "Envoyer le signalement"}
              </Button>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">Localisation</p>
              {selected ? (
                <>
                  <MapView
                    className="h-80"
                    markers={[{ id: selected._id, position: selected.localisation.coordinates, label: selected.nom }]}
                    fit={[selected.localisation.coordinates]}
                  />
                  <p className="mt-2 text-xs text-muted">{selected.adresse} · {selected.secteur.libelle}</p>
                </>
              ) : (
                <div className="flex h-80 items-center justify-center rounded-3xl border border-dashed border-line bg-white/60 px-6 text-center text-sm text-muted">
                  Choisissez un site pour voir sa position.
                </div>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

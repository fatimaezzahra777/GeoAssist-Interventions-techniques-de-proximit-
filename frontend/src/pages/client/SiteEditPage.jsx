import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSecteurs } from "../../api/secteursApi.js";
import { getSites, updateSite } from "../../api/sitesApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import { getErrorMessage } from "../../utils/errors.js";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Alert from "../../components/common/Alert.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";
import SiteForm from "../../components/sites/SiteForm.jsx";


export default function SiteEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const sitesQuery = useAsync(getSites);
  const secteursQuery = useAsync(() => getSecteurs());
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const loading = sitesQuery.loading || secteursQuery.loading;
  const error = sitesQuery.error || secteursQuery.error;
  const site = sitesQuery.data?.find((s) => s._id === id);

  const handleSubmit = async (payload) => {
    setBusy(true);
    setSubmitError("");
    try {
      await updateSite(id, payload);
      navigate("/client/sites", { state: { flash: "Site modifié avec succès." } });
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      setBusy(false);
    }
  };

   return (
    <section className="pt-6">
      <Eyebrow>Modifier le site</Eyebrow>
      <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        {site ? <>{site.nom}<span className="text-brand">.</span></> : "Modifier le site"}
      </h1>

      <div className="mt-8">
        {loading && <div className="h-96 animate-pulse rounded-3xl bg-white/70" />}
        {!loading && error && <Alert variant="error">{error}</Alert>}
        {!loading && !error && !site && (
          <div className="space-y-4">
            <Alert variant="error">Site introuvable.</Alert>
            <ButtonLink variant="outline" to="/client/sites">Retour aux sites</ButtonLink>
          </div>
        )}
        {!loading && !error && site && (
          <SiteForm
            initial={site}
            // secteurs actifs + secteur actuel du site (même s'il est devenu inactif)
            secteurs={secteursQuery.data.filter((s) => s.actif || s._id === site.secteur._id)}
            busy={busy}
            error={submitError}
            submitLabel="Enregistrer"
            onSubmit={handleSubmit}
          />
        )}
      </div>
    </section>
  );
}

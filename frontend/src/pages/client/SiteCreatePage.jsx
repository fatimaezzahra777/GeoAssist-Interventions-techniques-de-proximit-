import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSecteurs } from "../../api/secteursApi.js";
import { createSite } from "../../api/sitesApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import { getErrorMessage } from "../../utils/errors.js";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Alert from "../../components/common/Alert.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";
import SiteForm from "../../components/sites/SiteForm.jsx";

export default function SiteCreatePage() {
  const navigate = useNavigate();
  const { data: secteurs, loading, error } = useAsync(() => getSecteurs({ actif: true }));
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (payload) => {
    setBusy(true);
    setSubmitError("");
    try {
      await createSite(payload);
      navigate("/client/sites", { state: { flash: "Site créé avec succès." } });
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      setBusy(false);
    }
  };
   return (
    <section className="pt-6">
      <Eyebrow>Nouveau site</Eyebrow>
      <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Placez votre <span className="text-brand">site</span>.
      </h1>

      <div className="mt-8">
        {loading && <div className="h-96 animate-pulse rounded-3xl bg-white/70" />}
        {error && <Alert variant="error">{error}</Alert>}
        {!loading && !error && secteurs.length === 0 && (
          <EmptyState title="Aucun secteur actif" text="Aucun secteur n'est disponible pour le moment.">
            <ButtonLink variant="outline" to="/client/sites">Retour aux sites</ButtonLink>
          </EmptyState>
        )}
        {!loading && !error && secteurs.length > 0 && (
          <SiteForm secteurs={secteurs} busy={busy} error={submitError} submitLabel="Créer le site" onSubmit={handleSubmit} />
        )}
      </div>
    </section>
  );
}
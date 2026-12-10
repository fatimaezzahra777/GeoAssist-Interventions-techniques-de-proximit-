import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getSites } from "../../api/sitesApi.js";
import { useAsync } from "../../hooks/useAsync.js";
import Eyebrow from "../../components/common/Eyebrow.jsx";
import Alert from "../../components/common/Alert.jsx";
import { ButtonLink } from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";
import SiteCard from "../../components/sites/SiteCard.jsx";
import MapView from "../../components/map/MapView.jsx";

export default function SitesPage() {
  const { data: sites, loading, error, reload } = useAsync(getSites);
  const location = useLocation();
  const navigate = useNavigate();

  // Message de confirmation envoyé par la page de création / modification
  const [flash] = useState(location.state?.flash);
  useEffect(() => {
    if (flash) navigate(location.pathname, { replace: true, state: null });
  }, [flash, navigate, location.pathname]);

  const markers = (sites ?? []).map((s) => ({
    id: s._id,
    position: s.localisation.coordinates,
    label: `${s.nom} - ${s.adresse}`,
  }));

   return (
    <section className="pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Mes sites</Eyebrow>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Vos sites, <span className="text-brand">localisés</span>.
          </h1>
        </div>
        <ButtonLink to="/client/sites/nouveau" arrow>
          Nouveau site
        </ButtonLink>
      </div>

      <div className="mt-8 space-y-4">
        {flash && <Alert variant="success">{flash}</Alert>}
        {error && (
          <Alert variant="error">
            <span>{error}</span>{" "}
            <button type="button" onClick={reload} className="font-semibold underline">
              Réessayer
            </button>
          </Alert>
        )}
      </div>

      {loading && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-44 animate-pulse rounded-3xl bg-white/70" />
          ))}
        </div>
      )}

      {!loading && !error && sites.length === 0 && (
        <div className="mt-6">
          <EmptyState title="Aucun site pour l'instant" text="Ajoutez votre premier site pour pouvoir signaler une panne.">
            <ButtonLink to="/client/sites/nouveau" arrow>Créer un site</ButtonLink>
          </EmptyState>
        </div>
      )}

      {!loading && sites?.length > 0 && (
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-3">
            {sites.map((site) => (
              <SiteCard key={site._id} site={site} />
            ))}
          </div>
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-6">
              <MapView className="h-80 lg:h-[28rem]" markers={markers} fit={markers.map((m) => m.position)} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
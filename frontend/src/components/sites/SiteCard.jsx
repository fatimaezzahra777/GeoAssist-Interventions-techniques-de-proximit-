import { ButtonLink } from "../common/Button.jsx";
import { formatCoords } from "../../utils/geo.js";

export default function SiteCard({ site }) {
  const { secteur } = site;
  return (
    <article className="flex flex-col justify-between rounded-lg border border-line bg-white p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-sm bg-ink px-2 py-1 text-xs font-medium text-white">
            {secteur.code}
          </span>
          <span className="text-xs text-muted">{secteur.libelle}</span>
          {!secteur.actif && (
            <span className="rounded-sm bg-brand/10 px-2 py-1 text-xs font-medium text-brand">
              Secteur inactif
            </span>
          )}
        </div>
        <h3 className="mt-4 text-lg font-bold leading-tight">{site.nom}</h3>
        <p className="mt-1 text-sm text-muted">{site.adresse}</p>
        <p className="mt-3 text-xs text-muted">{formatCoords(site.localisation.coordinates)}</p>
        {site.verrouille && <p className="mt-2 text-xs font-medium text-muted">Point et secteur figés</p>}
      </div>

      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <ButtonLink variant="outline" to={`/client/sites/${site._id}/modifier`} className="px-5 py-2">
          Modifier
        </ButtonLink>
        {secteur.actif && (
          <ButtonLink to={`/client/interventions/nouveau?site=${site._id}`} className="px-5 py-2">
            Signaler une panne
          </ButtonLink>
        )}
      </div>
    </article>
  );
}

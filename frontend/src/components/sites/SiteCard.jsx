import { ButtonLink } from "../common/Button.jsx";
import { formatCoords } from "../../utils/geo.js";

export default function SiteCard({ site }) {
  const { secteur } = site;
  return (
    <article className="flex flex-col justify-between rounded-3xl border border-line bg-white p-5 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)]">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
            {secteur.code}
          </span>
          <span className="text-xs text-muted">{secteur.libelle}</span>
          {!secteur.actif && (
            <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
              Secteur inactif
            </span>
          )}
        </div>
        <h3 className="mt-4 text-lg font-bold leading-tight">{site.nom}</h3>
        <p className="mt-1 text-sm text-muted">{site.adresse}</p>
        <p className="mt-3 text-xs text-muted">{formatCoords(site.localisation.coordinates)}</p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        {site.verrouille ? (
          <span className="text-xs font-medium text-muted">Point et secteur figés</span>
        ) : (
          <span />
        )}
        <ButtonLink variant="outline" to={`/client/sites/${site._id}/modifier`} className="px-5 py-2">
          Modifier
        </ButtonLink>
      </div>
    </article>
  );
}
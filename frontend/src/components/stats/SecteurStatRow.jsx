import { formatMinutes } from "../../utils/dates.js";

export default function SecteurStatRow({ stat }) {
  return (
    <article className="rounded-lg border border-line bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-sm bg-ink px-2 py-1 text-xs font-medium text-white">{stat.code}</span>
          <h3 className="font-bold">{stat.libelle}</h3>
          {!stat.actif && (
            <span className="rounded-sm bg-brand/10 px-2 py-1 text-xs font-medium text-brand">Secteur inactif</span>
          )}
        </div>
        <dl className="flex gap-8 text-right">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">Total</dt>
            <dd className="text-lg font-semibold">{stat.total}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">Terminées</dt>
            <dd className="text-lg font-semibold">{stat.terminees}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">Délai moyen</dt>
            <dd className="text-lg font-semibold text-brand" title={stat.delaiMoyenMin === null ? "Aucune intervention terminée" : undefined}>
              {formatMinutes(stat.delaiMoyenMin)}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

import { formatKm } from "../../utils/geo.js";
import Button from "../common/Button.jsx";

export default function ResultCard({ rank, item, onTake, taking = false, disabled = false }) {
  return (
    <article className="flex flex-wrap items-center gap-5 rounded-3xl border border-line bg-white p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">
        {rank}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-lg font-bold leading-tight">{item.titre}</h3>
        <p className="mt-1 text-sm text-muted">
          {item.site} · {item.secteur.code} {item.secteur.libelle}
        </p>
      </div>
      <p className="shrink-0 text-right text-xl font-extrabold text-brand">{formatKm(item.distanceKm)}</p>
      {onTake && (
        <Button onClick={() => onTake(item)} disabled={disabled || taking} className="px-5 py-2">
          {taking ? "Prise en charge…" : "Prendre en charge"}
        </Button>
      )}
    </article>
  );
}
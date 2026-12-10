import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";
import { formDateTime } from "../../utils/dates.js";

export default function InterventionRow({ intervention: it}){
    return (
        <Link
        to={`/client/interventions/${it._id}`}
        className="grid items-center gap-3 rounded-3xl border border-line bg-white p-5 transition hover:border-ink sm:grid-cols-[1fr_auto]"
        >
        <div>
            <div className="flex flex-wrap items-center gap-3">
            <StatusBadge statut={it.statut} />
            <span className="text-xs text-muted">
                {it.secteur?.code} · {it.site?.nom}
            </span>
            </div>
            <h3 className="mt-2 text-lg font-bold leading-tight">{it.titre}</h3>
            <p className="mt-1 text-sm text-muted">
            {it.technicien ? `Technicien : ${it.technicien.nom}` : "En attente de prise en charge"}
            </p>
        </div>
        <p className="text-sm text-muted sm:text-right">{formDateTime(it.dateCreation)}</p>
        </Link>
    );
}
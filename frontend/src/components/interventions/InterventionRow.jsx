import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge.jsx";
import { formDateTime } from "../../utils/dates.js";

export default function InterventionRow({ intervention: it,basePath = "/client/interventions", mode = "client", highlight = false, }){
    return (
         <Link to={`${basePath}/${it._id}`}
            className={`grid items-center gap-3 rounded-3xl border bg-white p-5 transition hover:border-ink sm:grid-cols-[1fr_auto] ${
                highlight ? "border-brand ring-2 ring-brand/20" : "border-line"
            }`}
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
                {mode === "technicien"
                    ? it.site?.adresse
                    : it.technicien
                    ? `Technicien : ${it.technicien.nom}`
                    : "En attente de prise en charge"}
                </p>
            </div>
            <p className="text-sm text-muted sm:text-right">{formDateTime(it.dateCreation)}</p>
         </Link>
    );
}
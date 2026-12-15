import { STATUT_LABELS, STATUT_STYLES } from "../../utils/statuts.js";

export default function StatusBadge ({ statut }) {
    return (
        <span className={`inline-flex rounded-sm px-2 py-1 text-xs font-medium ${STATUT_STYLES[statut]}`}>
            {STATUT_LABELS[statut] ?? statut}
        </span>
    )
}

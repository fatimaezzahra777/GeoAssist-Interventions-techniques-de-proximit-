import { STATUT_LABELS, STATUT_STYLES } from "../../utils/statuts.js";

export default function StatusBadge ({ statut }) {
    return (
        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${STATUT_STYLES[statut]}`}>
            {STATUT_LABELS[statut] ?? statut}
        </span>
    )
}
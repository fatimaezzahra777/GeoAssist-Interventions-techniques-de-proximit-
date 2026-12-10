import { JOURNAL_LABELS } from "../../utils/statuts.js";
import { formDateTime } from "../../utils/dates.js";


const statutOf = (entry) => entry.statut ?? entry.nouveauStatut;

export default function Journal({ entries = [] }) {
  const sorted = [...entries].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <ol className="relative ml-2 space-y-6 border-l border-line pl-7">
      {sorted.map((entry, i) => {
        const last = i === sorted.length - 1;
        return (
          <li key={`${entry.date}-${i}`} className="relative">
            <span
              className={`absolute -left-[35px] top-1 h-3.5 w-3.5 rounded-full border-2 border-white ring-1 ring-line ${
                last ? "bg-brand" : "bg-ink"
              }`}
            />
            <p className="font-semibold">{JOURNAL_LABELS[statutOf(entry)] ?? statutOf(entry)}</p>
            <p className="text-sm text-muted">
              {entry.acteur?.nom ?? "Utilisateur"}
              {entry.acteur?.role ? ` (${entry.acteur.role})` : ""} · {formDateTime(entry.date)}
            </p>
          </li>
        );
      })}
    </ol>
  );
}
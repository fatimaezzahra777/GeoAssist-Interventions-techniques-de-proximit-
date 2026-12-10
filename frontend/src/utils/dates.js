export const formDateTime = (value) => 
    value ? new Date(value).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" }): "-";

export function formatDuration(start, end) {
    const minutes = Math.round((new Date(end) - new Date(start)) / 60000);
    if (minutes < 60) return `${minutes} min`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`;
}
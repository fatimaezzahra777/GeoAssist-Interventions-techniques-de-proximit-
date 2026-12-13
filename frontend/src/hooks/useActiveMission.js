import { useAsync } from "./useAsync.js";
import { getInterventions } from "../api/interventionApi.js";
import { STATUT } from "../utils/statuts.js";

export function useActiveMission() {
  const { data, loading, reload } = useAsync(() => getInterventions());
  const active = (data ?? []).find((m) => m.statut === STATUT.AFFECTEE || m.statut === STATUT.EN_COURS) ?? null;
  return { active, loading, reload };
}
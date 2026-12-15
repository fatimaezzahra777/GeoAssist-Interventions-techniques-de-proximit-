import { http } from "./http.js";

export const getInterventions = ({ statut, secteur } = {}) => {
    const params = {};
    if(statut) params.statut = statut;
    if(secteur) params.secteur = secteur;
    return http.get("/interventions", { params }).then((r) => r.data);
};

export const getIntervention = (id) => http.get(`/interventions/${id}`).then((r) => r.data);
export const createIntervention = (payload) => http.post("/interventions", payload).then((r) => r.data);
export const getProches = (rayon) =>
    http.get("/interventions/proches", { params: { rayon } }).then((r) => r.data);

export const prendreEnCharge = (id, rayon) =>
  http.patch(`/interventions/${id}/prise-en-charge`, { rayon }).then((r) => r.data);

export const changerStatut = (id, statut) =>
  http.patch(`/interventions/${id}/statut`, { statut }).then((r) => r.data);

export const addNote = (id, texte) => http.post(`/interventions/${id}/notes`, { texte }).then((r) => r.data);
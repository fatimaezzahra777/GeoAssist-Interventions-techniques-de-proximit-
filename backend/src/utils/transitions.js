import { STATUT } from "./statuts.js";
import { historyEntry } from "./historique.js";


export const buildTakeOverUpdate = ( technicienId, date = new Date()) => ({
    $set: { statut: STATUT.AFFECTEE, technicien: technicienId, technicienActif: technicienId },
    $push: { historique: historyEntry({ statut: STATUT.AFFECTEE, acteur: technicienId, date })},
});

export const STATUT_REQUIS = {
  [STATUT.EN_COURS]: STATUT.AFFECTEE,
  [STATUT.TERMINEE]: STATUT.EN_COURS,
};

export const buildTransitionUpdate = (cible, acteurId, date = new Date()) => ({
  $set: { statut: cible, ...(cible === STATUT.TERMINEE && { dateCloture: date }) },
  $push: { historique: historyEntry({ statut: cible, acteur: acteurId, date }) },
  ...(cible === STATUT.TERMINEE && { $unset: { technicienActif: "" } }),
});

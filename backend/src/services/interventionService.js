import { AppError } from "../utils/AppError.js";
import { STATUT } from "../utils/statuts.js";
import { historyEntry } from "../utils/historique.js";
import { siteRepository } from "../repositories/siteRepository.js";
import { secteurRepository } from "../repositories/secteurRepository.js";
import { interventionRepository } from "../repositories/interventionRepository.js";
import { assertEligible } from "./technicienService.js";

const idOf = (ref) => (ref ? String(ref._id ?? ref) : null);

export async function createIntervention(user, { titre, description, site: siteId }) {
    const site = await siteRepository.findById(siteId);
    if (!site) throw new AppError("Site introuvable", 404);
    if (idOf(site.client) !== idOf(user._id)) throw new AppError("Accès refusé à ce site", 403);

    const secteur = await secteurRepository.findById(site.secteur);
    if (!secteur || !secteur.actif) {
        throw new AppError("Ce secteur est inactif : signalement impossible", 400);
    }

    const now = new Date();
    return interventionRepository.create({
        titre,
        description,
        client: user._id,
        site: site._id,
        secteur: site.secteur, 
        localisation: { type: "Point", coordinates: [...site.localisation.coordinates] },
        statut: STATUT.A_PRENDRE,
        dateCreation: now,
        historique: [historyEntry({ statut: STATUT.A_PRENDRE, acteur: user._id, date: now })],
    });
}

export function listInterventions(user, { statut, secteur } = {}) {
  const filter = user.role === "client" ? { client: user._id } : { technicien: user._id };
  if (statut) filter.statut = statut;
  if (secteur) filter.secteur = secteur;
  return interventionRepository.findForList(filter);
}


export async function getIntervention(user, id) {
  const intervention = await interventionRepository.findByIdDetailed(id);
  if (!intervention) throw new AppError("Intervention introuvable", 404);

  const ownerId = user.role === "client" ? idOf(intervention.client) : idOf(intervention.technicien);
  if (ownerId !== idOf(user._id)) throw new AppError("Accès refusé à cette intervention", 403);

  return intervention;
}


export async function findNearby(technicien, rayonKm) {
  await assertEligible(technicien);
  return interventionRepository.findNearby({
    coordinates: technicien.localisation.coordinates,
    rayonKm,
  });
}
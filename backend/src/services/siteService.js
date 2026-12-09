import { AppError } from "../utils/AppError.js";
import { siteRepository } from "../repositories/siteRepository.js";
import { secteurRepository } from "../repositories/secteurRepository.js";
import { interventionRepository } from "../repositories/interventionRepository.js";

async function ensureActiveSecteur(secteurId) {
  const secteur = await secteurRepository.findById(secteurId);
  if (!secteur) throw new AppError("Secteur introuvable", 400);
  if (!secteur.actif) throw new AppError("Ce secteur est inactif", 400);
}

const samePoint = (a, b) => 
    a.coordinates[0] === b.coordinates[0] && a.coordinates[1] === b.coordinates[1];

export const listMySites = (clientId) => siteRepository.findByClient(clientId);

export async function createSite(clientId, data) {
  await ensureActiveSecteur(data.secteur);
  return siteRepository.create({ ...data, client: clientId });
}

export async function updateSite(clientId, siteId, changes) {
  const site = await siteRepository.findById(siteId);
  if (!site) throw new AppError("Site introuvable", 404);
  if (site.client.toString() !== clientId.toString()) {
    throw new AppError("Accès refusé à ce site", 403);
  }
  const updates = { ...changes };

  if (updates.secteur && updates.secteur === site.secteur.toString()) delete updates.secteur;
  if (updates.localisation && samePoint(updates.localisation, site.localisation)) {
    delete updates.localisation;
  }

  if (updates.secteur || updates.localisation) {
    if (await interventionRepository.existsBySite(siteId)) {
      throw new AppError("Le point et le secteur sont figés dès le premier signalement", 409);
    }
    if (updates.secteur) await ensureActiveSecteur(updates.secteur);
  }

  return siteRepository.updateById(siteId, updates);
}

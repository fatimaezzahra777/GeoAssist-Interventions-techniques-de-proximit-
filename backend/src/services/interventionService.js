import { AppError } from "../utils/AppError.js";
import { STATUT } from "../utils/statuts.js";
import { historyEntry } from "../utils/historique.js";
import { siteRepository } from "../repositories/siteRepository.js";
import { secteurRepository } from "../repositories/secteurRepository.js";
import { interventionRepository } from "../repositories/interventionRepository.js";
import { assertEligible } from "./technicienService.js";
import { buildTakeOverUpdate, buildTransitionUpdate, STATUT_REQUIS } from "../utils/transitions.js";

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

function assertParticipant(user, intervention) {
  const ownerId = user.role === "client" ? idOf(intervention.client) : idOf(intervention.technicien);
  if (ownerId !== idOf(user._id)) throw new AppError("Accès refusé à cette intervention", 403);
}


export async function getIntervention(user, id) {
  const intervention = await interventionRepository.findByIdDetailed(id);
  if (!intervention) throw new AppError("Intervention introuvable", 404);
  assertParticipant(user, intervention);
  return intervention;
}


export async function findNearby(technicien, rayonKm) {
  await assertEligible(technicien);
  return interventionRepository.findNearby({
    coordinates: technicien.localisation.coordinates,
    rayonKm,
  });
}

export async function takeOver(technicien, id, rayonKm) {
  await assertEligible(technicien);

  let taken;
  try {
    taken = await interventionRepository.takeOver({
      id,
      coordinates: technicien.localisation.coordinates,
      rayonKm,
      update: buildTakeOverUpdate(technicien._id),
    });
  } catch (err) {
    if (err.code === 11000) throw new AppError("Vous avez déjà une mission active", 409);
    throw err;
  }
  if (taken) return taken;


  const current = await interventionRepository.findById(id);
  if (!current) throw new AppError("Intervention introuvable", 404);
  if (current.statut !== STATUT.A_PRENDRE) {
    throw new AppError("Cette intervention a déjà été prise en charge", 409);
  }
  throw new AppError("Cette intervention est hors de votre rayon de recherche", 403);
}


export async function changeStatus(technicien, id, cible) {
  const current = await interventionRepository.findById(id);
  if (!current) throw new AppError("Intervention introuvable", 404);
  if (idOf(current.technicien) !== idOf(technicien._id)) {
    throw new AppError("Accès refusé à cette intervention", 403);
  }

  const requis = STATUT_REQUIS[cible];
  if (current.statut !== requis) {
    throw new AppError(
      `Transition invalide : l'intervention est « ${current.statut} », elle doit être « ${requis} » pour passer à « ${cible} »`,
      409
    );
  }


  const updated = await interventionRepository.transition({
    id,
    technicienId: technicien._id,
    from: requis,
    update: buildTransitionUpdate(cible, technicien._id),
  });
  if (!updated) throw new AppError("Transition invalide : l'état de l'intervention a changé", 409);
  return updated;
}

export async function addNote(user, id, texte) {
  const current = await interventionRepository.findById(id);
  if (!current) throw new AppError("Intervention introuvable", 404);
  assertParticipant(user, current);

  const CLOTUREE = "Cette intervention est clôturée : impossible d'ajouter une note";
  if (current.statut === STATUT.TERMINEE) throw new AppError(CLOTUREE, 409);

  const note = { texte, auteur: user._id, date: new Date() };
  // Le statut est revérifié dans la requête (la clôture a pu arriver entre-temps)
  const ownerField = user.role === "client" ? "client" : "technicien";
  const updated = await interventionRepository.addNote({ id, ownerField, ownerId: user._id, note });
  if (!updated) throw new AppError(CLOTUREE, 409);

  return updated.notes.at(-1);
}

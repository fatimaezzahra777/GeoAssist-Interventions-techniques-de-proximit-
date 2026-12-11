import { AppError } from "../utils/AppError.js";
import { userRepository } from "../repositories/userRepository.js";
import { interventionRepository } from "../repositories/interventionRepository.js";
import { toPublicUser } from "./authService.js";

export async function updatePosition(technicienId, localisation) {
  const user = await userRepository.updatePosition(technicienId, localisation, new Date());
  return toPublicUser(user);
}

export async function setDisponibilite(technicienId, disponible) {
  const user = await userRepository.updateDisponibilite(technicienId, disponible);
  return toPublicUser(user);
}

export async function assertEligible(technicien) {
  if (!technicien.disponible) {
    throw new AppError("Vous devez être disponible pour effectuer cette action", 403);
  }
  if (!technicien.localisation?.coordinates?.length) {
    throw new AppError("Enregistrez d'abord votre position", 403);
  }
  if (await interventionRepository.hasActiveMission(technicien._id)) {
    throw new AppError("Vous avez déjà une mission active", 403);
  }
}
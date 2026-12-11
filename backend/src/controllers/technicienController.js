import { asyncHandler } from "../utils/asyncHandler.js";
import * as technicienService from "../services/technicienService.js";

export const updatePosition = asyncHandler(async (req, res) => {
  res.json(await technicienService.updatePosition(req.user._id, req.body.localisation));
});

export const setDisponibilite = asyncHandler(async (req, res) => {
  res.json(await technicienService.setDisponibilite(req.user._id, req.body.disponible));
});
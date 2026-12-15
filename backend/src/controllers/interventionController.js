import { asyncHandler } from "../utils/asyncHandler.js";
import * as interventionService from "../services/interventionService.js";

export const create = asyncHandler(async (req, res) =>{
    const intervention = await interventionService.createIntervention(req.user, req.body);
    res.status(201).json(intervention);
});

export const list = asyncHandler(async (req, res) => {
    res.json(await interventionService.listInterventions(req.user, req.validatedQuery));
});

export const getOne = asyncHandler(async (req, res) => {
    res.json(await interventionService.getIntervention(req.user, req.params.id));
});

export const proches = asyncHandler(async (req, res) => {
  res.json(await interventionService.findNearby(req.user, req.validatedQuery.rayon));
});

export const takeOver = asyncHandler(async (req, res) => {
  res.json(await interventionService.takeOver(req.user, req.params.id, req.body.rayon));
});

export const changeStatus = asyncHandler(async (req, res) => {
  res.json(await interventionService.changeStatus(req.user, req.params.id, req.body.statut));
});

export const addNote = asyncHandler(async (req, res) => {
  res.status(201).json(await interventionService.addNote(req.user, req.params.id, req.body.texte));
});

export const statsSecteurs = asyncHandler(async (req, res) => {
  res.json(await interventionService.statsBySecteur(req.user, req.validatedQuery));
});

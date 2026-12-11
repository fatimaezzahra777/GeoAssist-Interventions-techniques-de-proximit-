import { asyncHandler } from "../utils/asyncHandler.js";
import * as interventionService from "../services/interventionService.js";

export const create = asyncHandler(async (req, res) =>{
    const intervention = await interventionService.createIntervention(req.user, req.body);
    res.status(201).json(intervention);
});

export const list = asyncHandler(async (req, res) => {
    res.json(await interventionService.listInterventions(req.user, req.validateQuery));
});

export const getOne = asyncHandler(async (req, res) => {
    res.json(await interventionService.getIntervention(req.user, req.params.id));
});

export const proches = asyncHandler(async (req, res) => {
  res.json(await interventionService.findNearby(req.user, req.validatedQuery.rayon));
});
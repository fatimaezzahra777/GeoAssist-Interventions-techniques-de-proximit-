import Joi from "joi";
import { objectId, idParamsSchema } from "./commonSchemas.js";
import { STATUTS } from "../utils/statuts.js";

export const createInterventionSchema = {
    body: Joi.object({
        titre: Joi.string().trim().min(3).max(120).required(),
        description: Joi.string().trim().min(7).max(1200).required(),
        site: objectId.required(),
    }),
};

export const listInterventionSchema = {
    query: Joi.object({
        statut: Joi.string().valid(...STATUTS),
        secteur: objectId,
    }),
};

export const prochesSchema = {
    query: Joi.object({
        rayon: Joi.number().positive().max(100).default(10),
    }),
};

export const interventionIdSchema = idParamsSchema;

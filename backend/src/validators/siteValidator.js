import Joi from "joi";
import { objectId, geoPoint, idParamsSchema } from "./commonSchemas.js";

export const createSiteSchema = {
    body: Joi.object({
        nom: Joi.string().trim().min(2).max(100).required(),
        adresse: Joi.string().trim().min(3).max(200).required(),
        secteur: objectId.required(),
        localisation: geoPoint.required(),
    }),
};

export const updateSiteSchema = {
    ...idParamsSchema,
    body: Joi.object({
        nom: Joi.string().trim().min(2).max(100),
        adresse: Joi.string().trim().min(3).max(100),
        secteur: objectId,
        localisation: geoPoint,
    })
        .min(1)
        .message({ "object.min": "Aucun champ à modifier"}),
};

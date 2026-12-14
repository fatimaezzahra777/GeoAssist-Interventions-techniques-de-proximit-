import Joi from "joi";
import { objectId, idParamsSchema } from "./commonSchemas.js";
import { STATUTS, STATUT } from "../utils/statuts.js";

const rayon = Joi.number().min(0.1).max(50).required().messages({
  "number.base": "Le rayon doit être un nombre",
  "number.min": "Le rayon doit être compris entre 0,1 et 50 km",
  "number.max": "Le rayon doit être compris entre 0,1 et 50 km",
  "any.required": "Le rayon est requis",
});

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
        rayon: Joi.number().min(0.1).max(50).default(10),
    }),
};

export const interventionIdSchema = idParamsSchema;

export const priseEnChargeSchema = {
  ...idParamsSchema,
  body: Joi.object({ rayon }),
};


export const changeStatutSchema = {
  ...idParamsSchema,
  body: Joi.object({
    statut: Joi.string().valid(STATUT.EN_COURS, STATUT.TERMINEE).required().messages({
      "any.only": "Le statut cible doit être « en_cours » ou « terminee »",
      "any.required": "Le statut cible est requis",
    }),
  }),
};

export const addNoteSchema = {
  ...idParamsSchema,
  body: Joi.object({
    texte: Joi.string().trim().min(1).max(1000).required().messages({
      "string.base": "Le texte de la note doit être une chaîne de caractères",
      "string.empty": "La note ne peut pas être vide",
      "string.max": "La note ne doit pas dépasser 1000 caractères",
      "any.required": "Le texte de la note est requis",
    }),
  }),
};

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
    texte: Joi.string().trim().min(1).max(1000).required(),
  }),
};

export const statsSecteursSchema = {
  query: Joi.object({
    debut: Joi.date().iso(),
    fin: Joi.date().iso(),
  }).custom((query, helpers) => {
    if (query.debut && query.fin && query.debut > query.fin) {
      return helpers.error("date.range");
    }
    return query;
  }).messages({ "date.range": "La date de début doit précéder la date de fin" }),
};

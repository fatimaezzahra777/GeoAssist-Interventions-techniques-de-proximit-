import Joi from "joi";
import { geoPoint } from "./commonSchemas.js";

export const positionSchema = {
  body: Joi.object({
    localisation: geoPoint.required(),
  }),
};

export const disponibiliteSchema = {
  body: Joi.object({
    disponible: Joi.boolean().strict().required().messages({
      "boolean.base": "disponible doit être true ou false",
      "any.required": "disponible est requis",
    }),
  }),
};
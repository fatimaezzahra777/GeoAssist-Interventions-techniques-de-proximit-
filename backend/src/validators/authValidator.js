import Joi from "joi";

export const loginSchema = {
  body: Joi.object({
    email: Joi.string().trim().lowercase().email().required().messages({
      "string.email": "E-mail invalide",
      "string.empty": "E-mail requis",
      "any.required": "E-mail requis",
    }),
    motDePasse: Joi.string().required().messages({
      "string.empty": "Mot de passe requis",
      "any.required": "Mot de passe requis",
    }),
  }),
};
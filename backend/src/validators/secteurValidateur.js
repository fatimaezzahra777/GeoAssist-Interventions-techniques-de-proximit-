import Joi from "joi";

export const listSecteursSchema = {
    query: Joi.object({
        actif: Joi.boolean(),
    })
} 
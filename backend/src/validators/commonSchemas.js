import Joi from "joi";

export const objectId = Joi.string().hex().length(24);

export const geoPoint = Joi.object({
  type: Joi.string().valid("Point").required(),
  coordinates: Joi.array()
    .ordered(
      Joi.number().min(-180).max(180).required(),
      Joi.number().min(-90).max(90).required(),
    )
    .length(2)
    .required(),
});

export const idParamsSchema = {
  params: Joi.object({ id: objectId.required() }),
};

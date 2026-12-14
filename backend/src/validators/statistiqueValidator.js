import Joi from "joi";

const dateIso = Joi.string()
  .pattern(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/)
  .custom((value, helpers) => {
    const time = Date.parse(value);
    if (Number.isNaN(time)) return helpers.error("date.invalide");
    const dateSeule = /^\d{4}-\d{2}-\d{2}$/.test(value);
    if (dateSeule && new Date(time).toISOString().slice(0, 10) !== value) return helpers.error("date.invalide");
    return value;
  })
  .messages({
    "string.pattern.base": "Date invalide : utilisez le format AAAA-MM-JJ",
    "date.invalide": "Date invalide : ce jour n'existe pas",
  });

export const statistiquesSchema = {
  query: Joi.object({
    debut: dateIso,
    fin: dateIso,
  })
    .custom((value, helpers) => {
      if (value.debut && value.fin && Date.parse(value.debut) > Date.parse(value.fin)) {
        return helpers.error("periode.invalide");
      }
      return value;
    })
    .messages({ "periode.invalide": "La date de début doit précéder la date de fin" }),
};
import Joi from 'joi';

export const albumPayloadSchema = Joi.object({
  name: Joi.string().required(),
  year: Joi.number()
    .integer()
    .min(1900)
    .max(new Date().getFullYear() + 1)
    .required(),
});

export const albumQuerySchema = Joi.object({
  name: Joi.string().empty(),
  year: Joi.string().empty(),
});

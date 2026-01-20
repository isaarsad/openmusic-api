import Joi from 'joi';

export const songPayloadSchema = Joi.object({
  title: Joi.string().required(),
  year: Joi.number()
    .integer()
    .min(1900)
    .max(new Date().getFullYear() + 1)
    .required(),
  performer: Joi.string().required(),
  genre: Joi.string().required(),
  duration: Joi.number(),
  albumId: Joi.string(),
});

export const songQuerySchema = Joi.object({
  title: Joi.string().empty(),
  performer: Joi.string().empty(),
});

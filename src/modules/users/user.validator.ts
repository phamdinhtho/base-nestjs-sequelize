import * as Joi from 'joi';

export const CreateUserSchema = Joi.object({
  userName: Joi.string().required(),
  password: Joi.string().required(),
  email: Joi.string().email().required(),
});

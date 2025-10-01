import * as Joi from 'joi';

export const CreateRoleSchema = Joi.object({
  name: Joi.string().required(),
});

export const UpdateRoleSchema = Joi.object({
  name: Joi.string().required(),
});

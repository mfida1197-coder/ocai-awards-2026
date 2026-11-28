const Joi = require('joi');
const { objectId, paginationQuery } = require('../middlewares/validate');

const title = Joi.string().trim().min(3).max(120);
const description = Joi.string().trim().min(10).max(1000);
const eligibilityCriteria = Joi.string().trim().min(10).max(1000);

const listAwards = {
  query: Joi.object({
    ...paginationQuery,
    status: Joi.string().valid('active', 'inactive', 'all').default('active'),
  }),
};

const createAward = {
  body: Joi.object({
    title: title.required(),
    description: description.required(),
    eligibilityCriteria: eligibilityCriteria.required(),
    isActive: Joi.boolean().default(true),
  }),
};

const updateAward = {
  params: Joi.object({ id: objectId.required() }),
  body: Joi.object({
    title,
    description,
    eligibilityCriteria,
    isActive: Joi.boolean(),
  })
    .min(1)
    .messages({ 'object.min': 'Send at least one field to update' }),
};

module.exports = { listAwards, createAward, updateAward };

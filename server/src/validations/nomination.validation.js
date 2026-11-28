const Joi = require('joi');
const { objectId, paginationQuery } = require('../middlewares/validate');
const {
  AGE_GROUPS,
  NOMINATE_FOR_OPTIONS,
  NOMINATION_STATUSES,
  REVIEW_DECISIONS,
} = require('../models/constants');

const phoneNumber = Joi.string()
  .trim()
  .pattern(/^\+?[0-9\s-]{7,20}$/)
  .messages({ 'string.pattern.base': '{{#label}} must be a valid phone number' });

// Joi checks the shape; the guardian rule itself lives in the nomination service.
const createNomination = {
  body: Joi.object({
    nominateFor: Joi.string()
      .valid(...NOMINATE_FOR_OPTIONS)
      .required(),
    nomineeName: Joi.string().trim().min(2).max(80).required(),
    award: objectId.required(),
    ageGroup: Joi.string()
      .valid(...AGE_GROUPS)
      .required(),
    nomineePhone: phoneNumber.required(),
    nomineeEmail: Joi.string().trim().lowercase().email().required(),
    socialProfileUrl: Joi.string()
      .trim()
      .uri({ scheme: ['http', 'https'] })
      .allow(''),
    biography: Joi.string().trim().min(30).max(1000).required(),
    guardianName: Joi.string().trim().max(80).allow(''),
    guardianContact: phoneNumber.allow(''),
  }),
};

const getMyNominations = {
  query: Joi.object(paginationQuery),
};

const listAllNominations = {
  query: Joi.object({
    ...paginationQuery,
    status: Joi.string().valid(...NOMINATION_STATUSES),
    award: objectId,
    submittedBy: objectId,
  }),
};

const reviewNomination = {
  params: Joi.object({ id: objectId.required() }),
  body: Joi.object({
    status: Joi.string()
      .valid(...REVIEW_DECISIONS)
      .required(),
    adminRemarks: Joi.string().trim().max(500).allow('').default(''),
  }),
};

module.exports = { createNomination, getMyNominations, listAllNominations, reviewNomination };

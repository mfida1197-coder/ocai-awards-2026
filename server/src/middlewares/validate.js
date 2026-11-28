const Joi = require('joi');
const ApiError = require('../utils/ApiError');

const REQUEST_PARTS = ['params', 'query', 'body'];

// Each route passes a schema object like { body: Joi.object(...), query: ... }.
function validate(schema) {
  return (req, res, next) => {
    for (const part of REQUEST_PARTS) {
      if (!schema[part]) {
        continue;
      }

      const { value, error } = schema[part].validate(req[part], {
        abortEarly: true,
        stripUnknown: true,
        errors: { wrap: { label: false } },
      });

      if (error) {
        return next(new ApiError(400, error.details[0].message));
      }
      req[part] = value;
    }
    return next();
  };
}

const objectId = Joi.string()
  .hex()
  .length(24)
  .messages({
    'string.hex': '{{#label}} must be a valid id',
    'string.length': '{{#label}} must be a valid id',
  });

const paginationQuery = {
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().trim().allow('').max(100).default(''),
};

module.exports = { validate, objectId, paginationQuery };

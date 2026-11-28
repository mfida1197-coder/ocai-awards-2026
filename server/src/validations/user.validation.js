const Joi = require('joi');
const { paginationQuery } = require('../middlewares/validate');

const listUsers = {
  query: Joi.object(paginationQuery),
};

module.exports = { listUsers };

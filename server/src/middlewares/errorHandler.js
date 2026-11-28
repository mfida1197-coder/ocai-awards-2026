const mongoose = require('mongoose');
const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');
const config = require('../config/env');

function notFound(req, res, next) {
  next(new ApiError(404, `Route ${req.method} ${req.originalUrl} not found`));
}

function toApiError(error) {
  if (error instanceof ApiError) {
    return error;
  }
  if (error instanceof mongoose.Error.ValidationError) {
    const firstMessage = Object.values(error.errors)[0].message;
    return new ApiError(400, firstMessage);
  }
  if (error instanceof mongoose.Error.CastError) {
    return new ApiError(400, `Invalid value for ${error.path}`);
  }
  if (error.code === 11000) {
    return new ApiError(409, 'A record with these details already exists');
  }
  if (error.type === 'entity.parse.failed') {
    return new ApiError(400, 'Request body is not valid JSON');
  }
  return new ApiError(500, 'Something went wrong on our side');
}

// Express recognises an error handler by its four arguments, so `next` must stay.
// eslint-disable-next-line no-unused-vars
function errorHandler(error, req, res, next) {
  const apiError = toApiError(error);

  if (apiError.statusCode >= 500) {
    logger.error(error.stack);
  }

  const body = { success: false, message: apiError.message };
  if (config.env === 'development' && apiError.statusCode >= 500) {
    body.stack = error.stack;
  }

  res.status(apiError.statusCode).json(body);
}

module.exports = { notFound, errorHandler };

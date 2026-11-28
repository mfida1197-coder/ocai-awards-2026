const ApiError = require('../utils/ApiError');

// Runs after requireAuth, so req.user is always set here.
function requireAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return next(new ApiError(403, 'You do not have permission to do that'));
  }
  return next();
}

module.exports = requireAdmin;

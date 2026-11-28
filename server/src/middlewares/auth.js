const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const catchAsync = require('../utils/catchAsync');
const { verifyAuthToken } = require('../services/token.service');

function readBearerToken(req) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return null;
  }
  return token;
}

// The user is reloaded on every request so a deleted account or changed role takes effect at once.
async function findUserForToken(token) {
  let payload;
  try {
    payload = verifyAuthToken(token);
  } catch {
    return null;
  }
  return User.findById(payload.sub);
}

const requireAuth = catchAsync(async (req, res, next) => {
  const token = readBearerToken(req);
  if (!token) {
    return next(new ApiError(401, 'Please log in to continue'));
  }

  const user = await findUserForToken(token);
  if (!user) {
    return next(new ApiError(401, 'Your session has expired, please log in again'));
  }

  req.user = user;
  return next();
});

// Used on public routes that show admins a little more (inactive awards) without blocking visitors.
const optionalAuth = catchAsync(async (req, res, next) => {
  const token = readBearerToken(req);
  if (token) {
    req.user = await findUserForToken(token);
  }
  next();
});

module.exports = { requireAuth, optionalAuth };

const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const { generateAuthToken } = require('./token.service');

function toAuthResponse(user) {
  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: generateAuthToken(user),
  };
}

async function registerUser({ name, email, password }) {
  const emailTaken = await User.exists({ email });
  if (emailTaken) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const user = await User.create({ name, email, password });
  return toAuthResponse(user);
}

async function loginUser({ email, password }) {
  // The hash is excluded by default, so login is the one place that asks for it.
  const user = await User.findOne({ email }).select('+password');

  const passwordMatches = user && (await user.isPasswordMatch(password));
  if (!passwordMatches) {
    throw new ApiError(401, 'Incorrect email or password');
  }

  return toAuthResponse(user);
}

module.exports = { registerUser, loginUser };

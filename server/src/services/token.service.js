const jwt = require('jsonwebtoken');
const config = require('../config/env');

function generateAuthToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

function verifyAuthToken(token) {
  return jwt.verify(token, config.jwtSecret);
}

module.exports = { generateAuthToken, verifyAuthToken };

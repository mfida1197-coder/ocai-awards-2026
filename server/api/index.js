const app = require('../src/app');
const { connectDatabase } = require('../src/config/db');

// Vercel entry point: each invocation reuses the cached MongoDB connection, then hands off to Express.
module.exports = async function handler(req, res) {
  await connectDatabase();
  return app(req, res);
};

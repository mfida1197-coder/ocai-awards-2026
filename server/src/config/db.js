const mongoose = require('mongoose');
const config = require('./env');

const SERVER_SELECTION_TIMEOUT_MS = 10000;

// Serverless platforms such as Vercel reuse a warm process between requests, so the connection
// lives on globalThis and is handed back instead of opening a new one on every invocation.
const cache = globalThis.mongooseConnectionCache || { connection: null, pendingConnection: null };
globalThis.mongooseConnectionCache = cache;

async function openConnection(uri) {
  try {
    const mongooseInstance = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS,
    });
    return mongooseInstance.connection;
  } catch (error) {
    // Forget the failed attempt so the next request tries again instead of reusing the failure.
    cache.pendingConnection = null;
    throw error;
  }
}

async function connectDatabase(uri = config.mongodbUri) {
  if (cache.connection) {
    return cache.connection;
  }
  if (!cache.pendingConnection) {
    cache.pendingConnection = openConnection(uri);
  }
  cache.connection = await cache.pendingConnection;
  return cache.connection;
}

async function disconnectDatabase() {
  await mongoose.disconnect();
  cache.connection = null;
  cache.pendingConnection = null;
}

module.exports = { connectDatabase, disconnectDatabase };

const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let memoryServer;

async function startTestDatabase() {
  memoryServer = await MongoMemoryServer.create();
  await mongoose.connect(memoryServer.getUri());
  // The duplicate tests rely on the unique indexes, so make sure they exist before any test runs.
  await mongoose.connection.syncIndexes();
}

async function clearTestDatabase() {
  const collections = Object.values(mongoose.connection.collections);
  await Promise.all(collections.map((collection) => collection.deleteMany({})));
}

async function stopTestDatabase() {
  await mongoose.disconnect();
  await memoryServer.stop();
}

function useTestDatabase() {
  beforeAll(startTestDatabase);
  afterEach(clearTestDatabase);
  afterAll(stopTestDatabase);
}

module.exports = { useTestDatabase };

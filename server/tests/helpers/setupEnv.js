// Set before the app loads, so tests never depend on a developer's local .env file.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-that-is-long-enough';
process.env.MONGODB_URI = 'mongodb://placeholder-replaced-by-memory-server';

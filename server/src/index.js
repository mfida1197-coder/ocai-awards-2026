const app = require('./app');
const config = require('./config/env');
const { connectDatabase } = require('./config/db');
const logger = require('./utils/logger');

async function startServer() {
  await connectDatabase(config.mongodbUri);
  logger.info('Connected to MongoDB');

  app.listen(config.port, () => {
    logger.info(`OCAI Awards API listening on port ${config.port}`);
  });
}

startServer().catch((error) => {
  logger.error(`Failed to start server: ${error.message}`);
  process.exit(1);
});

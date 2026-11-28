const config = require('../src/config/env');
const { connectDatabase, disconnectDatabase } = require('../src/config/db');
const User = require('../src/models/User');
const Award = require('../src/models/Award');
const Nomination = require('../src/models/Nomination');
const generateNominationId = require('../src/utils/generateNominationId');
const logger = require('../src/utils/logger');
const seedData = require('./seedData');

async function clearCollections() {
  await Promise.all([User.deleteMany({}), Award.deleteMany({}), Nomination.deleteMany({})]);
}

// User.create (not insertMany) so the pre-save hook hashes every password.
async function createUsers() {
  const memberAccounts = seedData.demoUsers.map((user) => ({
    ...user,
    password: seedData.DEMO_USER_PASSWORD,
  }));
  const users = await User.create([seedData.adminAccount, ...memberAccounts]);
  return new Map(users.map((user) => [user.email, user._id]));
}

async function createAwards() {
  const awards = await Award.create(seedData.awards);
  return new Map(awards.map((award) => [award.title, award._id]));
}

async function createNominations(userIdsByEmail, awardIdsByTitle) {
  const records = seedData.nominations.map((nomination) => ({
    ...nomination,
    nominationId: generateNominationId(),
    submittedBy: userIdsByEmail.get(nomination.submittedBy),
    award: awardIdsByTitle.get(nomination.award),
  }));
  return Nomination.create(records);
}

async function seed() {
  if (config.env === 'production') {
    throw new Error('Refusing to seed: NODE_ENV is production and seeding wipes every collection');
  }

  await connectDatabase(config.mongodbUri);
  await clearCollections();

  const userIdsByEmail = await createUsers();
  const awardIdsByTitle = await createAwards();
  const nominations = await createNominations(userIdsByEmail, awardIdsByTitle);

  logger.info(
    `Seeded ${userIdsByEmail.size} users, ${awardIdsByTitle.size} awards and ${nominations.length} nominations`,
  );
}

seed()
  .catch((error) => {
    logger.error(`Seeding failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(disconnectDatabase);

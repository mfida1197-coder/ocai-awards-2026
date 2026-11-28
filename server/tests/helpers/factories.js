const User = require('../../src/models/User');
const Award = require('../../src/models/Award');
const { generateAuthToken } = require('../../src/services/token.service');

let sequence = 0;

function nextSequence() {
  sequence += 1;
  return sequence;
}

function createUser(overrides = {}) {
  const number = nextSequence();
  return User.create({
    name: `Test User ${number}`,
    email: `user${number}@test.example.com`,
    password: 'Password123',
    role: 'user',
    ...overrides,
  });
}

function createAdmin() {
  return createUser({ role: 'admin' });
}

function createAward(overrides = {}) {
  const number = nextSequence();
  return Award.create({
    title: `Test Award ${number}`,
    description: 'An award used only by the automated tests.',
    eligibilityCriteria: 'Anyone created by the test suite is eligible.',
    ...overrides,
  });
}

function authHeader(user) {
  return { Authorization: `Bearer ${generateAuthToken(user)}` };
}

function nominationBody(awardId, overrides = {}) {
  const number = nextSequence();
  return {
    nominateFor: 'someone',
    nomineeName: `Nominee ${number}`,
    nomineeEmail: `nominee${number}@test.example.com`,
    nomineePhone: '+92 300 1234567',
    socialProfileUrl: 'https://www.linkedin.com/in/nominee-example',
    biography: 'A nominee created by the automated tests with a long enough biography.',
    ageGroup: '26-40',
    award: String(awardId),
    ...overrides,
  };
}

module.exports = { createUser, createAdmin, createAward, authHeader, nominationBody };

const Award = require('../models/Award');
const Nomination = require('../models/Nomination');
const ApiError = require('../utils/ApiError');
const escapeRegex = require('../utils/escapeRegex');
const generateNominationId = require('../utils/generateNominationId');
const { parsePagination, buildPage } = require('../utils/pagination');
const { MINOR_AGE_GROUP, MAX_NOMINATION_CATEGORIES } = require('../models/constants');

const DUPLICATE_MESSAGE = "You've already nominated this person for this award.";
const CATEGORY_LIMIT_MESSAGE = "You've already nominated in two categories — that's the maximum.";
const GUARDIAN_MESSAGE = "Nominees aged 8–17 need a parent or legal guardian's name and contact.";
const MAX_ID_ATTEMPTS = 3;

async function findOpenAward(awardId) {
  const award = await Award.findById(awardId);
  if (!award || !award.isActive) {
    throw new ApiError(404, 'That award category is not open for nominations');
  }
  return award;
}

function assertGuardianDetails({ ageGroup, guardianName, guardianContact }) {
  if (ageGroup !== MINOR_AGE_GROUP) {
    return;
  }
  if (!guardianName || !guardianContact) {
    throw new ApiError(400, GUARDIAN_MESSAGE);
  }
}

async function getNominatedAwardIds(userId) {
  const awardIds = await Nomination.distinct('award', { submittedBy: userId });
  return awardIds.map(String);
}

async function assertWithinCategoryLimit(userId, awardId) {
  const nominatedAwardIds = await getNominatedAwardIds(userId);
  const isNewCategory = !nominatedAwardIds.includes(String(awardId));

  if (isNewCategory && nominatedAwardIds.length >= MAX_NOMINATION_CATEGORIES) {
    throw new ApiError(409, CATEGORY_LIMIT_MESSAGE);
  }
}

// MongoDB enforces this too via the compound unique index — this check exists to return a friendly 409.
async function assertNotDuplicate(userId, nomineeEmail, awardId) {
  const alreadyNominated = await Nomination.exists({
    submittedBy: userId,
    nomineeEmail,
    award: awardId,
  });
  if (alreadyNominated) {
    throw new ApiError(409, DUPLICATE_MESSAGE);
  }
}

function buildNominationRecord(user, input) {
  const record = { ...input, submittedBy: user._id };

  // A self-nomination always uses the account email, so it cannot dodge the duplicate rule.
  if (input.nominateFor === 'self') {
    record.nomineeEmail = user.email;
  }

  if (input.ageGroup !== MINOR_AGE_GROUP) {
    delete record.guardianName;
    delete record.guardianContact;
  }

  return record;
}

function isDuplicateKeyOn(error, field) {
  return error.code === 11000 && error.keyPattern && error.keyPattern[field];
}

// Two requests can pass the duplicate check at the same moment; the index decides the winner.
async function saveWithUniqueId(record) {
  for (let attempt = 1; attempt <= MAX_ID_ATTEMPTS; attempt += 1) {
    try {
      return await Nomination.create({ ...record, nominationId: generateNominationId() });
    } catch (error) {
      if (isDuplicateKeyOn(error, 'nomineeEmail')) {
        throw new ApiError(409, DUPLICATE_MESSAGE);
      }
      const canRetry = isDuplicateKeyOn(error, 'nominationId') && attempt < MAX_ID_ATTEMPTS;
      if (!canRetry) {
        throw error;
      }
    }
  }
  throw new ApiError(500, 'Could not generate a nomination ID, please try again');
}

async function createNomination(user, input) {
  const award = await findOpenAward(input.award);
  const record = buildNominationRecord(user, input);

  assertGuardianDetails(record);
  await assertWithinCategoryLimit(user._id, award._id);
  await assertNotDuplicate(user._id, record.nomineeEmail, award._id);

  const nomination = await saveWithUniqueId(record);
  return nomination.populate('award', 'title');
}

function buildSearchFilter(search, fields) {
  if (!search) {
    return {};
  }
  const pattern = new RegExp(escapeRegex(search), 'i');
  return { $or: fields.map((field) => ({ [field]: pattern })) };
}

async function getMyNominations(userId, { page, limit, search }) {
  const pagination = parsePagination({ page, limit });
  const filter = {
    submittedBy: userId,
    ...buildSearchFilter(search, ['nomineeName', 'nominationId']),
  };

  const [nominations, total] = await Promise.all([
    Nomination.find(filter)
      .populate('award', 'title')
      .sort({ createdAt: -1 })
      .skip(pagination.skip)
      .limit(pagination.limit),
    Nomination.countDocuments(filter),
  ]);

  return buildPage(nominations, total, pagination);
}

async function listAllNominations({ page, limit, search, status, award, submittedBy }) {
  const pagination = parsePagination({ page, limit });
  const filter = buildSearchFilter(search, ['nomineeName', 'nomineeEmail', 'nominationId']);

  if (status) {
    filter.status = status;
  }
  if (award) {
    filter.award = award;
  }
  if (submittedBy) {
    filter.submittedBy = submittedBy;
  }

  const [nominations, total] = await Promise.all([
    Nomination.find(filter)
      .populate('award', 'title')
      .populate('submittedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(pagination.skip)
      .limit(pagination.limit),
    Nomination.countDocuments(filter),
  ]);

  return buildPage(nominations, total, pagination);
}

async function reviewNomination(nominationId, { status, adminRemarks }) {
  const nomination = await Nomination.findById(nominationId);
  if (!nomination) {
    throw new ApiError(404, 'Nomination not found');
  }

  nomination.status = status;
  nomination.adminRemarks = adminRemarks;
  await nomination.save();

  return nomination.populate([
    { path: 'award', select: 'title' },
    { path: 'submittedBy', select: 'name email' },
  ]);
}

module.exports = {
  createNomination,
  getMyNominations,
  listAllNominations,
  reviewNomination,
};

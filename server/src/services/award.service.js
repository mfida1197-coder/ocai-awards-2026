const Award = require('../models/Award');
const ApiError = require('../utils/ApiError');
const escapeRegex = require('../utils/escapeRegex');
const { parsePagination, buildPage } = require('../utils/pagination');

const ACTIVE_FILTERS = {
  active: { isActive: true },
  inactive: { isActive: false },
  all: {},
};

// Visitors and members only ever see active awards, whatever filter they send.
function resolveActiveFilter(status, viewer) {
  const isAdmin = viewer && viewer.role === 'admin';
  if (!isAdmin) {
    return ACTIVE_FILTERS.active;
  }
  return ACTIVE_FILTERS[status];
}

async function listAwards({ page, limit, search, status }, viewer) {
  const pagination = parsePagination({ page, limit });
  const filter = { ...resolveActiveFilter(status, viewer) };

  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ title: pattern }, { description: pattern }, { eligibilityCriteria: pattern }];
  }

  const [awards, total] = await Promise.all([
    Award.find(filter).sort({ title: 1 }).skip(pagination.skip).limit(pagination.limit),
    Award.countDocuments(filter),
  ]);

  return buildPage(awards, total, pagination);
}

async function assertTitleAvailable(title, excludeAwardId) {
  const filter = { title: new RegExp(`^${escapeRegex(title)}$`, 'i') };
  if (excludeAwardId) {
    filter._id = { $ne: excludeAwardId };
  }

  const titleTaken = await Award.exists(filter);
  if (titleTaken) {
    throw new ApiError(409, 'An award with this title already exists');
  }
}

async function createAward(awardInput) {
  await assertTitleAvailable(awardInput.title);
  return Award.create(awardInput);
}

async function updateAward(awardId, updates) {
  const award = await Award.findById(awardId);
  if (!award) {
    throw new ApiError(404, 'Award not found');
  }

  if (updates.title) {
    await assertTitleAvailable(updates.title, awardId);
  }

  award.set(updates);
  return award.save();
}

module.exports = { listAwards, createAward, updateAward };

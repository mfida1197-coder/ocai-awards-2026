const User = require('../models/User');
const Nomination = require('../models/Nomination');
const escapeRegex = require('../utils/escapeRegex');
const { parsePagination, buildPage } = require('../utils/pagination');

async function countNominationsPerUser(userIds) {
  const groups = await Nomination.aggregate([
    { $match: { submittedBy: { $in: userIds } } },
    { $group: { _id: '$submittedBy', count: { $sum: 1 } } },
  ]);

  const countsByUserId = new Map();
  for (const group of groups) {
    countsByUserId.set(String(group._id), group.count);
  }
  return countsByUserId;
}

async function listUsers({ page, limit, search }) {
  const pagination = parsePagination({ page, limit });
  const filter = {};

  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ name: pattern }, { email: pattern }];
  }

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(pagination.skip).limit(pagination.limit),
    User.countDocuments(filter),
  ]);

  const countsByUserId = await countNominationsPerUser(users.map((user) => user._id));
  const usersWithCounts = users.map((user) => ({
    ...user.toJSON(),
    nominationCount: countsByUserId.get(String(user._id)) || 0,
  }));

  return buildPage(usersWithCounts, total, pagination);
}

module.exports = { listUsers };

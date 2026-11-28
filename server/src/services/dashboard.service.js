const User = require('../models/User');
const Nomination = require('../models/Nomination');

const RECENT_NOMINATIONS_LIMIT = 5;

async function countNominationsByStatus() {
  const groups = await Nomination.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);

  const counts = { Pending: 0, Accepted: 0, Rejected: 0 };
  for (const group of groups) {
    counts[group._id] = group.count;
  }
  return counts;
}

async function getDashboardStats() {
  const [totalUsers, statusCounts, recentNominations] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    countNominationsByStatus(),
    Nomination.find()
      .populate('award', 'title')
      .populate('submittedBy', 'name email')
      .sort({ createdAt: -1 })
      .limit(RECENT_NOMINATIONS_LIMIT),
  ]);

  return {
    totalUsers,
    totalNominations: statusCounts.Pending + statusCounts.Accepted + statusCounts.Rejected,
    pendingNominations: statusCounts.Pending,
    acceptedNominations: statusCounts.Accepted,
    rejectedNominations: statusCounts.Rejected,
    recentNominations,
  };
}

module.exports = { getDashboardStats };

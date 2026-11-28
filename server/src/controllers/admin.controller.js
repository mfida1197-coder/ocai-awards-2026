const catchAsync = require('../utils/catchAsync');
const dashboardService = require('../services/dashboard.service');
const nominationService = require('../services/nomination.service');
const awardService = require('../services/award.service');
const userService = require('../services/user.service');

const getDashboard = catchAsync(async (req, res) => {
  const stats = await dashboardService.getDashboardStats();
  res.status(200).json({ success: true, data: stats });
});

const listNominations = catchAsync(async (req, res) => {
  const nominationsPage = await nominationService.listAllNominations(req.query);
  res.status(200).json({ success: true, data: nominationsPage });
});

const reviewNomination = catchAsync(async (req, res) => {
  const nomination = await nominationService.reviewNomination(req.params.id, req.body);
  res.status(200).json({ success: true, data: nomination });
});

const createAward = catchAsync(async (req, res) => {
  const award = await awardService.createAward(req.body);
  res.status(201).json({ success: true, data: award });
});

const updateAward = catchAsync(async (req, res) => {
  const award = await awardService.updateAward(req.params.id, req.body);
  res.status(200).json({ success: true, data: award });
});

const listUsers = catchAsync(async (req, res) => {
  const usersPage = await userService.listUsers(req.query);
  res.status(200).json({ success: true, data: usersPage });
});

module.exports = {
  getDashboard,
  listNominations,
  reviewNomination,
  createAward,
  updateAward,
  listUsers,
};

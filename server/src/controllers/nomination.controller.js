const catchAsync = require('../utils/catchAsync');
const nominationService = require('../services/nomination.service');

const createNomination = catchAsync(async (req, res) => {
  const nomination = await nominationService.createNomination(req.user, req.body);
  res.status(201).json({ success: true, data: nomination });
});

const getMyNominations = catchAsync(async (req, res) => {
  const nominationsPage = await nominationService.getMyNominations(req.user._id, req.query);
  res.status(200).json({ success: true, data: nominationsPage });
});

module.exports = { createNomination, getMyNominations };

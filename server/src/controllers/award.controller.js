const catchAsync = require('../utils/catchAsync');
const awardService = require('../services/award.service');

const listAwards = catchAsync(async (req, res) => {
  const awardsPage = await awardService.listAwards(req.query, req.user);
  res.status(200).json({ success: true, data: awardsPage });
});

module.exports = { listAwards };

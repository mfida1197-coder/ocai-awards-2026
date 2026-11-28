const catchAsync = require('../utils/catchAsync');
const authService = require('../services/auth.service');

const register = catchAsync(async (req, res) => {
  const session = await authService.registerUser(req.body);
  res.status(201).json({ success: true, data: session });
});

const login = catchAsync(async (req, res) => {
  const session = await authService.loginUser(req.body);
  res.status(200).json({ success: true, data: session });
});

module.exports = { register, login };

const express = require('express');
const authRoutes = require('./auth.routes');
const awardRoutes = require('./award.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/awards', awardRoutes);

module.exports = router;

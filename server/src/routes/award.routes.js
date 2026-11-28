const express = require('express');
const { validate } = require('../middlewares/validate');
const { optionalAuth } = require('../middlewares/auth');
const awardValidation = require('../validations/award.validation');
const awardController = require('../controllers/award.controller');

const router = express.Router();

router.get('/', optionalAuth, validate(awardValidation.listAwards), awardController.listAwards);

module.exports = router;

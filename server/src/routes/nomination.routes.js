const express = require('express');
const { validate } = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');
const nominationValidation = require('../validations/nomination.validation');
const nominationController = require('../controllers/nomination.controller');

const router = express.Router();

router.use(requireAuth);

router.post(
  '/',
  validate(nominationValidation.createNomination),
  nominationController.createNomination,
);
router.get(
  '/me',
  validate(nominationValidation.getMyNominations),
  nominationController.getMyNominations,
);

module.exports = router;

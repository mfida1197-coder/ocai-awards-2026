const express = require('express');
const { validate } = require('../middlewares/validate');
const { requireAuth } = require('../middlewares/auth');
const requireAdmin = require('../middlewares/requireAdmin');
const nominationValidation = require('../validations/nomination.validation');
const awardValidation = require('../validations/award.validation');
const userValidation = require('../validations/user.validation');
const adminController = require('../controllers/admin.controller');

const router = express.Router();

// Applied once at the top so no admin route can be added without the role check.
router.use(requireAuth, requireAdmin);

router.get('/dashboard', adminController.getDashboard);

router.get(
  '/nominations',
  validate(nominationValidation.listAllNominations),
  adminController.listNominations,
);
router.patch(
  '/nominations/:id/status',
  validate(nominationValidation.reviewNomination),
  adminController.reviewNomination,
);

router.post('/awards', validate(awardValidation.createAward), adminController.createAward);
router.patch('/awards/:id', validate(awardValidation.updateAward), adminController.updateAward);

router.get('/users', validate(userValidation.listUsers), adminController.listUsers);

module.exports = router;

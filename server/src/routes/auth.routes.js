const express = require('express');
const { validate } = require('../middlewares/validate');
const { authRateLimiter } = require('../middlewares/rateLimiter');
const authValidation = require('../validations/auth.validation');
const authController = require('../controllers/auth.controller');

const router = express.Router();

router.use(authRateLimiter);

router.post('/register', validate(authValidation.register), authController.register);
router.post('/login', validate(authValidation.login), authController.login);

module.exports = router;

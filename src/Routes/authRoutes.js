const express = require('express');
const AuthController = require('../Controllers/authController');
const catchAsync = require('../Middleware/catchAsync');
const validateRequest = require('../Middleware/validateRequest');
const { loginSchema } = require('../DTOs/auth.dto');

const router = express.Router();

router.post('/login', validateRequest(loginSchema), catchAsync(AuthController.login));

module.exports = router;
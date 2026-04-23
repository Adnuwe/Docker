const express = require('express');
const authController = require('../controllers/authController');
const asyncHandler = require('../utils/asyncHandler');
const { requireGuest } = require('../middleware/auth');

const router = express.Router();

router.get('/register', requireGuest, authController.renderRegister);
router.post('/register', requireGuest, asyncHandler(authController.register));
router.get('/login', requireGuest, authController.renderLogin);
router.post('/login', requireGuest, asyncHandler(authController.login));
router.post('/logout', authController.logout);

module.exports = router;

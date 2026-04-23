const express = require('express');
const asyncHandler = require('../utils/asyncHandler');
const pageController = require('../controllers/pageController');

const router = express.Router();

router.get('/', asyncHandler(pageController.renderHome));
router.get('/about', pageController.renderAbout);
router.get('/contacts', pageController.renderContacts);

module.exports = router;

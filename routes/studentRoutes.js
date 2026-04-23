const express = require('express');
const studentController = require('../controllers/studentController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/students', requireAuth, asyncHandler(studentController.listStudents));
router.get('/students/:id', requireAuth, asyncHandler(studentController.showStudent));

module.exports = router;

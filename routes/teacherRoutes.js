const express = require('express');
const teacherController = require('../controllers/teacherController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/teachers', requireAuth, asyncHandler(teacherController.listTeachers));
router.get('/teachers/:id', requireAuth, asyncHandler(teacherController.showTeacher));

module.exports = router;

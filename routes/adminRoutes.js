const express = require('express');
const adminController = require('../controllers/adminController');
const studentController = require('../controllers/studentController');
const teacherController = require('../controllers/teacherController');
const asyncHandler = require('../utils/asyncHandler');
const { requireAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.use(requireAuth, requireAdmin);

router.get('/admin', asyncHandler(adminController.renderDashboard));

router.get('/admin/students/new', studentController.renderCreateForm);
router.post('/admin/students/new', asyncHandler(studentController.createStudent));
router.get('/admin/students/:id/edit', asyncHandler(studentController.renderEditForm));
router.post('/admin/students/:id/edit', asyncHandler(studentController.updateStudent));
router.post('/admin/students/:id/delete', asyncHandler(studentController.removeStudent));

router.get('/admin/teachers/new', teacherController.renderCreateForm);
router.post('/admin/teachers/new', asyncHandler(teacherController.createTeacher));
router.get('/admin/teachers/:id/edit', asyncHandler(teacherController.renderEditForm));
router.post('/admin/teachers/:id/edit', asyncHandler(teacherController.updateTeacher));
router.post('/admin/teachers/:id/delete', asyncHandler(teacherController.removeTeacher));

module.exports = router;

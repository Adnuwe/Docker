const teacherModel = require('../models/teacherModel');
const { setFlash } = require('../utils/flash');
const { resolvePhotoPath } = require('../utils/photos');

async function listTeachers(req, res) {
  const teachers = await teacherModel.getAllTeachers();
  res.render('teachers/index', { teachers });
}

async function showTeacher(req, res) {
  const teacher = await teacherModel.getTeacherById(req.params.id);
  if (!teacher) {
    return res.status(404).render('errors/404');
  }
  res.render('teachers/show', { teacher });
}

function renderCreateForm(req, res) {
  res.render('teachers/form', {
    title: 'Добавить преподавателя',
    formAction: '/admin/teachers/new',
    teacher: null
  });
}

async function createTeacher(req, res) {
  await teacherModel.createTeacher({
    full_name: req.body.full_name,
    department: req.body.department,
    experience_years: req.body.experience_years,
    email: req.body.email,
    phone: req.body.phone,
    subject_name: req.body.subject_name,
    office_room: req.body.office_room,
    degree_title: req.body.degree_title,
    photo_path: resolvePhotoPath(req.body.photo_path, '/photos/12.jpg')
  });

  setFlash(req, 'success', 'Преподаватель добавлен.');
  res.redirect('/teachers');
}

async function renderEditForm(req, res) {
  const teacher = await teacherModel.getTeacherById(req.params.id);
  if (!teacher) {
    return res.status(404).render('errors/404');
  }

  res.render('teachers/form', {
    title: 'Редактировать преподавателя',
    formAction: `/admin/teachers/${req.params.id}/edit`,
    teacher
  });
}

async function updateTeacher(req, res) {
  const currentTeacher = await teacherModel.getTeacherById(req.params.id);
  if (!currentTeacher) {
    return res.status(404).render('errors/404');
  }

  await teacherModel.updateTeacher(req.params.id, {
    full_name: req.body.full_name,
    department: req.body.department,
    experience_years: req.body.experience_years,
    email: req.body.email,
    phone: req.body.phone,
    subject_name: req.body.subject_name,
    office_room: req.body.office_room,
    degree_title: req.body.degree_title,
    photo_path: resolvePhotoPath(req.body.photo_path, currentTeacher.photo_path)
  });

  setFlash(req, 'success', 'Данные преподавателя обновлены.');
  res.redirect('/teachers');
}

async function removeTeacher(req, res) {
  await teacherModel.deleteTeacher(req.params.id);
  setFlash(req, 'success', 'Преподаватель удалён.');
  res.redirect('/teachers');
}

module.exports = {
  listTeachers,
  showTeacher,
  renderCreateForm,
  createTeacher,
  renderEditForm,
  updateTeacher,
  removeTeacher
};

const studentModel = require('../models/studentModel');
const { setFlash } = require('../utils/flash');
const { resolvePhotoPath } = require('../utils/photos');

async function listStudents(req, res) {
  const students = await studentModel.getAllStudents();
  res.render('students/index', { students });
}

async function showStudent(req, res) {
  const student = await studentModel.getStudentById(req.params.id);
  if (!student) {
    return res.status(404).render('errors/404');
  }
  res.render('students/show', { student });
}

function renderCreateForm(req, res) {
  res.render('students/form', {
    title: 'Добавить студента',
    formAction: '/admin/students/new',
    student: null
  });
}

async function createStudent(req, res) {
  await studentModel.createStudent({
    full_name: req.body.full_name,
    group_name: req.body.group_name,
    age: req.body.age,
    email: req.body.email,
    phone: req.body.phone,
    city: req.body.city,
    specialty: req.body.specialty,
    avg_grade: req.body.avg_grade,
    photo_path: resolvePhotoPath(req.body.photo_path, '/photos/8.jpg')
  });

  setFlash(req, 'success', 'Студент добавлен.');
  res.redirect('/students');
}

async function renderEditForm(req, res) {
  const student = await studentModel.getStudentById(req.params.id);
  if (!student) {
    return res.status(404).render('errors/404');
  }

  res.render('students/form', {
    title: 'Редактировать студента',
    formAction: `/admin/students/${req.params.id}/edit`,
    student
  });
}

async function updateStudent(req, res) {
  const currentStudent = await studentModel.getStudentById(req.params.id);
  if (!currentStudent) {
    return res.status(404).render('errors/404');
  }

  await studentModel.updateStudent(req.params.id, {
    full_name: req.body.full_name,
    group_name: req.body.group_name,
    age: req.body.age,
    email: req.body.email,
    phone: req.body.phone,
    city: req.body.city,
    specialty: req.body.specialty,
    avg_grade: req.body.avg_grade,
    photo_path: resolvePhotoPath(req.body.photo_path, currentStudent.photo_path)
  });

  setFlash(req, 'success', 'Данные студента обновлены.');
  res.redirect('/students');
}

async function removeStudent(req, res) {
  await studentModel.deleteStudent(req.params.id);
  setFlash(req, 'success', 'Студент удалён.');
  res.redirect('/students');
}

module.exports = {
  listStudents,
  showStudent,
  renderCreateForm,
  createStudent,
  renderEditForm,
  updateStudent,
  removeStudent
};

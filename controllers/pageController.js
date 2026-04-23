const studentModel = require('../models/studentModel');
const teacherModel = require('../models/teacherModel');

async function renderHome(req, res) {
  const [students, teachers] = await Promise.all([
    studentModel.countStudents(),
    teacherModel.countTeachers()
  ]);

  res.render('home', {
    stats: {
      students,
      teachers
    }
  });
}

function renderAbout(req, res) {
  res.render('about');
}

function renderContacts(req, res) {
  res.render('contacts');
}

module.exports = {
  renderHome,
  renderAbout,
  renderContacts
};

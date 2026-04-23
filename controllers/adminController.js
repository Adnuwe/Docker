const studentModel = require('../models/studentModel');
const teacherModel = require('../models/teacherModel');
const userModel = require('../models/userModel');

async function renderDashboard(req, res) {
  const [students, teachers, users] = await Promise.all([
    studentModel.countStudents(),
    teacherModel.countTeachers(),
    userModel.countUsers()
  ]);

  res.render('admin/dashboard', {
    stats: {
      students,
      teachers,
      users
    }
  });
}

module.exports = {
  renderDashboard
};

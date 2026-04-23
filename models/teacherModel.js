const { pool } = require('../config/db');

async function getAllTeachers() {
  const [rows] = await pool.query('SELECT * FROM teachers ORDER BY id DESC');
  return rows;
}

async function getTeacherById(id) {
  const [rows] = await pool.query('SELECT * FROM teachers WHERE id = ?', [id]);
  return rows[0] || null;
}

async function createTeacher(teacher) {
  const [result] = await pool.query(
    `INSERT INTO teachers (full_name, department, experience_years, email, phone, subject_name, office_room, degree_title, photo_path)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      teacher.full_name,
      teacher.department,
      teacher.experience_years,
      teacher.email,
      teacher.phone,
      teacher.subject_name,
      teacher.office_room,
      teacher.degree_title,
      teacher.photo_path
    ]
  );
  return result.insertId;
}

async function updateTeacher(id, teacher) {
  await pool.query(
    `UPDATE teachers
     SET full_name = ?, department = ?, experience_years = ?, email = ?, phone = ?, subject_name = ?, office_room = ?, degree_title = ?, photo_path = ?
     WHERE id = ?`,
    [
      teacher.full_name,
      teacher.department,
      teacher.experience_years,
      teacher.email,
      teacher.phone,
      teacher.subject_name,
      teacher.office_room,
      teacher.degree_title,
      teacher.photo_path,
      id
    ]
  );
}

async function deleteTeacher(id) {
  await pool.query('DELETE FROM teachers WHERE id = ?', [id]);
}

async function countTeachers() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS count FROM teachers');
  return row.count;
}

module.exports = {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  countTeachers
};

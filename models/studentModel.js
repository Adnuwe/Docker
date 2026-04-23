const { pool } = require('../config/db');

async function getAllStudents() {
  const [rows] = await pool.query('SELECT * FROM students ORDER BY id DESC');
  return rows;
}

async function getStudentById(id) {
  const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
  return rows[0] || null;
}

async function createStudent(student) {
  const [result] = await pool.query(
    `INSERT INTO students (full_name, group_name, age, email, phone, city, specialty, avg_grade, photo_path)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      student.full_name,
      student.group_name,
      student.age,
      student.email,
      student.phone,
      student.city,
      student.specialty,
      student.avg_grade,
      student.photo_path
    ]
  );
  return result.insertId;
}

async function updateStudent(id, student) {
  await pool.query(
    `UPDATE students
     SET full_name = ?, group_name = ?, age = ?, email = ?, phone = ?, city = ?, specialty = ?, avg_grade = ?, photo_path = ?
     WHERE id = ?`,
    [
      student.full_name,
      student.group_name,
      student.age,
      student.email,
      student.phone,
      student.city,
      student.specialty,
      student.avg_grade,
      student.photo_path,
      id
    ]
  );
}

async function deleteStudent(id) {
  await pool.query('DELETE FROM students WHERE id = ?', [id]);
}

async function countStudents() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS count FROM students');
  return row.count;
}

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  countStudents
};

const bcrypt = require('bcryptjs');
const { pool, waitForDatabase } = require('../config/db');
const { buildStudentRows, buildTeacherRows } = require('./seeds');

async function createTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      group_name VARCHAR(100) NOT NULL,
      age INT NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      city VARCHAR(100) NOT NULL,
      specialty VARCHAR(150) NOT NULL,
      avg_grade DECIMAL(3,2) NOT NULL,
      photo_path VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS teachers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(150) NOT NULL,
      department VARCHAR(150) NOT NULL,
      experience_years INT NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      subject_name VARCHAR(150) NOT NULL,
      office_room VARCHAR(50) NOT NULL,
      degree_title VARCHAR(150) NOT NULL,
      photo_path VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

async function seedUsers() {
  const [[countRow]] = await pool.query('SELECT COUNT(*) AS count FROM users');
  if (countRow.count > 0) {
    return;
  }

  const adminPasswordHash = await bcrypt.hash('admin123', 10);
  const userPasswordHash = await bcrypt.hash('user123', 10);

  await pool.query(
    'INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?), (?, ?, ?)',
    ['admin', adminPasswordHash, 'admin', 'user', userPasswordHash, 'user']
  );
}

async function seedStudents() {
  const [[countRow]] = await pool.query('SELECT COUNT(*) AS count FROM students');
  if (countRow.count > 0) {
    return;
  }

  await pool.query(
    `INSERT INTO students (full_name, group_name, age, email, phone, city, specialty, avg_grade, photo_path) VALUES ?`,
    [buildStudentRows()]
  );
}

async function seedTeachers() {
  const [[countRow]] = await pool.query('SELECT COUNT(*) AS count FROM teachers');
  if (countRow.count > 0) {
    return;
  }

  await pool.query(
    `INSERT INTO teachers (full_name, department, experience_years, email, phone, subject_name, office_room, degree_title, photo_path) VALUES ?`,
    [buildTeacherRows()]
  );
}

async function initializeDatabase() {
  await waitForDatabase();
  await createTables();
  await seedUsers();
  await seedStudents();
  await seedTeachers();
  console.log('Database initialized.');
}

module.exports = {
  initializeDatabase
};

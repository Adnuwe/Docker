const studentPhotoPaths = [
  '/photos/8.jpg',
  '/photos/9.jpg',
  '/photos/10.jpg',
  '/photos/11.jpg',
  '/photos/12.jpg',
  '/photos/13.jpg'
];

const teacherPhotoPaths = [
  '/photos/7.jpg',
  '/photos/8.jpg',
  '/photos/9.jpg',
  '/photos/10.jpg',
  '/photos/11.jpg',
  '/photos/12.jpg'
];

function buildStudentRows() {
  const cities = ['Москва', 'Казань', 'Уфа', 'Пермь', 'Самара', 'Омск', 'Томск', 'Тула'];
  const groups = ['ИСП-23-1', 'ИСП-23-2', 'ИСП-22-1', 'ИС-21-1'];
  const specialties = ['Информационные системы', 'Программирование', 'Кибербезопасность', 'Сетевое администрирование'];
  const rows = [];

  for (let i = 1; i <= 100; i += 1) {
    rows.push([
      `Студент ${i}`,
      groups[i % groups.length],
      17 + (i % 6),
      `student${i}@apt.local`,
      `+7-900-100-${String(i).padStart(4, '0')}`,
      cities[i % cities.length],
      specialties[i % specialties.length],
      (3.5 + (i % 15) * 0.1).toFixed(2),
      studentPhotoPaths[i % studentPhotoPaths.length]
    ]);
  }

  return rows;
}

function buildTeacherRows() {
  const departments = ['ИТ-отделение', 'Прикладная информатика', 'Веб-разработка', 'Базы данных'];
  const subjects = ['JavaScript', 'Docker', 'MySQL', 'Сети', 'Алгоритмы'];
  const degrees = ['Преподаватель', 'Старший преподаватель', 'Методист', 'Доцент'];
  const rows = [];

  for (let i = 1; i <= 100; i += 1) {
    rows.push([
      `Преподаватель ${i}`,
      departments[i % departments.length],
      3 + (i % 25),
      `teacher${i}@apt.local`,
      `+7-901-200-${String(i).padStart(4, '0')}`,
      subjects[i % subjects.length],
      `Каб. ${100 + i}`,
      degrees[i % degrees.length],
      teacherPhotoPaths[i % teacherPhotoPaths.length]
    ]);
  }

  return rows;
}

module.exports = {
  buildStudentRows,
  buildTeacherRows
};

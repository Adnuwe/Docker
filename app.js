const express = require('express');
const path = require('path');
const session = require('express-session');
const attachLocals = require('./middleware/attachLocals');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const { initializeDatabase } = require('./db/init');

const pageRoutes = require('./routes/pageRoutes');
const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => {
  res.status(200).send('ok');
});

app.use(session({
  secret: process.env.SESSION_SECRET || 'super_secret_key',
  resave: false,
  saveUninitialized: false
}));

app.use(attachLocals);

app.use(pageRoutes);
app.use(authRoutes);
app.use(studentRoutes);
app.use(teacherRoutes);
app.use(adminRoutes);

app.use(notFound);
app.use(errorHandler);

initializeDatabase()
  .then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to initialize application:', error);
    process.exit(1);
  });
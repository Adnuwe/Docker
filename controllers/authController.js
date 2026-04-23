const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');
const { setFlash } = require('../utils/flash');

function renderRegister(req, res) {
  res.render('register');
}

async function register(req, res) {
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');

  if (!username || password.length < 4) {
    setFlash(req, 'error', 'Введите логин и пароль не короче 4 символов.');
    return res.redirect('/register');
  }

  const existingUser = await userModel.findByUsername(username);
  if (existingUser) {
    setFlash(req, 'error', 'Такой пользователь уже существует.');
    return res.redirect('/register');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await userModel.createUser({ username, passwordHash, role: 'user' });

  setFlash(req, 'success', 'Регистрация выполнена. Теперь войдите в систему.');
  return res.redirect('/login');
}

function renderLogin(req, res) {
  res.render('login');
}

async function login(req, res) {
  const username = String(req.body.username || '').trim();
  const password = String(req.body.password || '');

  const user = await userModel.findByUsername(username);
  if (!user) {
    setFlash(req, 'error', 'Неверный логин или пароль.');
    return res.redirect('/login');
  }

  const isValidPassword = await bcrypt.compare(password, user.password_hash);
  if (!isValidPassword) {
    setFlash(req, 'error', 'Неверный логин или пароль.');
    return res.redirect('/login');
  }

  req.session.user = {
    id: user.id,
    username: user.username,
    role: user.role
  };

  setFlash(req, 'success', `Вы вошли как ${user.username}.`);
  return res.redirect('/');
}

function logout(req, res) {
  req.session.destroy(() => {
    res.redirect('/');
  });
}

module.exports = {
  renderRegister,
  register,
  renderLogin,
  login,
  logout
};

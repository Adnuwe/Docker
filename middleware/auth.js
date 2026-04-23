const { setFlash } = require('../utils/flash');

function requireAuth(req, res, next) {
  if (!req.session.user) {
    setFlash(req, 'error', 'Сначала выполните вход.');
    return res.redirect('/login');
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    setFlash(req, 'error', 'Доступ только для администратора.');
    return res.redirect('/');
  }
  next();
}

function requireGuest(req, res, next) {
  if (req.session.user) {
    return res.redirect('/');
  }
  next();
}

module.exports = {
  requireAuth,
  requireAdmin,
  requireGuest
};

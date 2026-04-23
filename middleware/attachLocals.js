const { consumeFlash } = require('../utils/flash');

function attachLocals(req, res, next) {
  res.locals.currentUser = req.session.user || null;
  res.locals.currentPath = req.path;
  res.locals.message = consumeFlash(req);
  next();
}

module.exports = attachLocals;

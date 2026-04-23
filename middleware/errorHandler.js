function errorHandler(error, req, res, next) {
  console.error(error);
  res.status(500).render('errors/500');
}

module.exports = errorHandler;

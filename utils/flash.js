function setFlash(req, type, text) {
  req.session.message = { type, text };
}

function consumeFlash(req) {
  const message = req.session.message || null;
  delete req.session.message;
  return message;
}

module.exports = {
  setFlash,
  consumeFlash
};

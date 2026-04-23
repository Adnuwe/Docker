function resolvePhotoPath(rawPath, fallback) {
  const cleanPath = String(rawPath || '').trim();
  return cleanPath || fallback;
}

module.exports = {
  resolvePhotoPath
};

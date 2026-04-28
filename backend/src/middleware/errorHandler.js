function errorHandler(error, req, res, next) {
  const errorCode = error?.code;

  if (errorCode === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ message: 'File too large. Maximum size is 5MB.' });
  }

  if (error?.message === 'Only image uploads are allowed') {
    return res.status(400).json({ message: error?.message });
  }

  console.error(error);
  return res.status(error?.statusCode || 500).json({
    message: error?.message || 'Internal server error',
  });
}

module.exports = errorHandler;
const { validationResult } = require('express-validator');

function validationMiddleware(req, res, next) {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: result.array().map((error) => ({ field: error.path, message: error.msg })),
    });
  }

  return next();
}

module.exports = validationMiddleware;
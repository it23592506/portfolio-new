const rateLimit = require('express-rate-limit');

const contactRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many contact requests. Please try again later.',
  },
});

module.exports = { contactRateLimiter };
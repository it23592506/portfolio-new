const router = require('express').Router();
const { body } = require('express-validator');
const validationMiddleware = require('../middleware/validationMiddleware');
const { login, logout, me } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('Password is required'),
    validationMiddleware,
  ],
  login,
);

router.post('/logout', logout);
router.get('/me', authMiddleware, me);

module.exports = router;
const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const { contactRateLimiter } = require('../middleware/rateLimiter');
const { createContact, getMessages, markMessageAsRead, deleteMessage, contactValidators } = require('../controllers/contactController');

router.post('/', contactRateLimiter, contactValidators, validationMiddleware, createContact);
router.get('/messages', authMiddleware, getMessages);
router.patch('/messages/:id/read', authMiddleware, markMessageAsRead);
router.delete('/messages/:id', authMiddleware, deleteMessage);

module.exports = router;
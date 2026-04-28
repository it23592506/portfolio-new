const router = require('express').Router();
const { body, param } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const { getTestimonials, createNewTestimonial, updateExistingTestimonial, deleteExistingTestimonial } = require('../controllers/testimonialController');

router.get('/', getTestimonials);
router.post(
  '/',
  authMiddleware,
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Name is required'),
    body('role').trim().isLength({ min: 2 }).withMessage('Role is required'),
    body('company').trim().isLength({ min: 2 }).withMessage('Company is required'),
    body('quote').trim().isLength({ min: 10 }).withMessage('Quote is required'),
    validationMiddleware,
  ],
  createNewTestimonial,
);
router.put('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], updateExistingTestimonial);
router.delete('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], deleteExistingTestimonial);

module.exports = router;
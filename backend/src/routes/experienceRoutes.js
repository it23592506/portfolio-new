const router = require('express').Router();
const { body, param } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const { getExperience, createNewExperience, updateExistingExperience, deleteExistingExperience, reorderExperienceList } = require('../controllers/experienceController');

router.get('/', getExperience);
router.put('/reorder', authMiddleware, reorderExperienceList);
router.post(
  '/',
  authMiddleware,
  [
    body('role').trim().isLength({ min: 2 }).withMessage('Role is required'),
    body('company').trim().isLength({ min: 2 }).withMessage('Company is required'),
    body('start_date').isISO8601().withMessage('Start date is required'),
    body('description').trim().isLength({ min: 10 }).withMessage('Description is required'),
    body('type').isIn(['work', 'education']).withMessage('Experience type must be work or education'),
    validationMiddleware,
  ],
  createNewExperience,
);
router.put('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], updateExistingExperience);
router.delete('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], deleteExistingExperience);

module.exports = router;
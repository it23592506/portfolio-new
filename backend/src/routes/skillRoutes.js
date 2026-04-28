const router = require('express').Router();
const { body, param } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const { getSkills, createNewSkill, updateExistingSkill, deleteExistingSkill, reorderSkillList } = require('../controllers/skillController');

router.get('/', getSkills);
router.put('/reorder', authMiddleware, reorderSkillList);
router.post(
  '/',
  authMiddleware,
  [
    body('name').trim().isLength({ min: 2 }).withMessage('Skill name is required'),
    body('category').trim().isLength({ min: 2 }).withMessage('Category is required'),
    body('icon').trim().isLength({ min: 2 }).withMessage('Icon is required'),
    body('proficiency').isInt({ min: 1, max: 100 }).withMessage('Proficiency must be between 1 and 100'),
    validationMiddleware,
  ],
  createNewSkill,
);
router.put('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], updateExistingSkill);
router.delete('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], deleteExistingSkill);

module.exports = router;
const router = require('express').Router();
const { body, param } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const upload = require('../middleware/uploadMiddleware');
const {
  getProjects,
  getProject,
  createNewProject,
  updateExistingProject,
  deleteExistingProject,
  uploadProjectImage,
  reorderProjectList,
} = require('../controllers/projectController');

const projectValidators = [
  body('title').trim().isLength({ min: 2 }).withMessage('Title is required'),
  body('description').trim().isLength({ min: 10 }).withMessage('Description is required'),
  body('long_description').trim().isLength({ min: 20 }).withMessage('Long description is required'),
  body('tech_stack').isArray({ min: 1 }).withMessage('Tech stack must be an array'),
  validationMiddleware,
];

router.get('/', getProjects);
router.get('/:id', [param('id').isInt({ min: 1 }), validationMiddleware], getProject);
router.post('/', authMiddleware, projectValidators, createNewProject);
router.put('/reorder', authMiddleware, reorderProjectList);
router.put('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], updateExistingProject);
router.delete('/:id', authMiddleware, [param('id').isInt({ min: 1 }), validationMiddleware], deleteExistingProject);
router.post('/:id/image', authMiddleware, upload.single('image'), uploadProjectImage);

module.exports = router;
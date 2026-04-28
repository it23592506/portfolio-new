const router = require('express').Router();
const { body } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');
const validationMiddleware = require('../middleware/validationMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { getPublicProfile, updatePublicProfile, uploadProfilePhoto } = require('../controllers/profileController');

router.get('/', getPublicProfile);
router.put(
  '/',
  authMiddleware,
  [
    body('full_name').trim().isLength({ min: 2 }).withMessage('Full name is required'),
    body('title').trim().isLength({ min: 2 }).withMessage('Title is required'),
    body('bio').trim().isLength({ min: 10 }).withMessage('Bio is required'),
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    validationMiddleware,
  ],
  updatePublicProfile,
);
router.post('/photo', authMiddleware, upload.single('photo'), uploadProfilePhoto);

module.exports = router;
const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { uploadMedia, getMedia, deleteMedia } = require('../controllers/mediaController');

router.post('/', authMiddleware, upload.single('file'), uploadMedia);
router.get('/', authMiddleware, getMedia);
router.delete('/:id', authMiddleware, deleteMedia);

module.exports = router;
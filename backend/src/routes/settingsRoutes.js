const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getSiteSettings, updateSiteSettings } = require('../controllers/settingsController');

router.get('/', getSiteSettings);
router.put('/', authMiddleware, updateSiteSettings);

module.exports = router;
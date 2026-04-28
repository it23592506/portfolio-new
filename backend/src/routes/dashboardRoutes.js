const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getDashboardOverview } = require('../controllers/dashboardController');

router.get('/', authMiddleware, getDashboardOverview);

module.exports = router;
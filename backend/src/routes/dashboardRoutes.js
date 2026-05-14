const express = require('express');
const {getUserDashboard, getIndustryDashboard} = require('../controllers/dashboardController');
const {auth, requireRole} = require('../middleware/auth');

const router = express.Router();

router.get('/user', auth, requireRole('user'), getUserDashboard);
router.get('/industry', auth, requireRole('industry'), getIndustryDashboard);

module.exports = router;

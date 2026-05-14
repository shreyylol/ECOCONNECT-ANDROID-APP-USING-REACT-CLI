const express = require('express');
const {getNearbyIndustries, getIndustryById} = require('../controllers/industryController');
const {auth} = require('../middleware/auth');

const router = express.Router();

router.get('/nearby', auth, getNearbyIndustries);
router.get('/:industryId', auth, getIndustryById);

module.exports = router;

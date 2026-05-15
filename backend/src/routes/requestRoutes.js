const express = require('express');
const {
  createRequest,
  getUserRequests,
  getIndustryRequests,
  getRequestById,
  updateRequestStatus,
  completeRequest,
} = require('../controllers/requestController');
const {auth, requireRole} = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, requireRole('user'), createRequest);
router.get('/my', auth, requireRole('user'), getUserRequests);
router.get('/industry', auth, requireRole('industry'), getIndustryRequests);
router.get('/:requestId', auth, getRequestById);
router.patch('/:requestId/status', auth, requireRole('industry'), updateRequestStatus);
router.patch('/:requestId/complete', auth, requireRole('industry'), completeRequest);

module.exports = router;

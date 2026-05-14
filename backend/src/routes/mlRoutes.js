const express = require('express');
const multer = require('multer');
const {classifyWaste} = require('../controllers/mlController');
const {auth, requireRole} = require('../middleware/auth');

const router = express.Router();
const upload = multer({storage: multer.memoryStorage()});

router.post('/classify', auth, requireRole('user'), upload.single('image'), classifyWaste);

module.exports = router;

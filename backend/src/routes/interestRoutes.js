const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const { sendInterest, getMyInterests, respondToInterest } = require('../controllers/interestController');

router.post('/', protect, sendInterest);
router.get('/', protect, getMyInterests);
router.put('/:id', protect, respondToInterest);

module.exports = router;

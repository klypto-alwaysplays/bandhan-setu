const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  getMyProfile,
  getProfileById,
  browseProfiles,
  createProfile,
  updateProfile,
} = require('../controllers/profileController');

router.get('/browse', protect, browseProfiles);
router.get('/me', protect, getMyProfile);
router.post('/', protect, createProfile);
router.put('/', protect, updateProfile);
router.get('/:id', protect, getProfileById);

module.exports = router;

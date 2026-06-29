const Profile = require('../models/Profile');

const getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getProfileById = async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id).populate('user', 'email');
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const browseProfiles = async (req, res) => {
  try {
    const { religion, gender, minAge, maxAge, city } = req.query;
    const filter = { user: { $ne: req.user._id } };

    if (gender) filter.gender = gender;
    if (religion) filter.religion = new RegExp(religion, 'i');
    if (city) filter.city = new RegExp(city, 'i');

    if (minAge || maxAge) {
      const now = new Date();
      if (maxAge) filter.dateOfBirth = { $gte: new Date(now.getFullYear() - Number(maxAge), now.getMonth(), now.getDate()) };
      if (minAge) {
        filter.dateOfBirth = {
          ...filter.dateOfBirth,
          $lte: new Date(now.getFullYear() - Number(minAge), now.getMonth(), now.getDate()),
        };
      }
    }

    const profiles = await Profile.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: profiles.length, data: profiles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const createProfile = async (req, res) => {
  try {
    const exists = await Profile.findOne({ user: req.user._id });
    if (exists) return res.status(400).json({ success: false, message: 'Profile already exists. Use update instead.' });

    const profile = await Profile.create({ ...req.body, user: req.user._id });
    res.status(201).json({ success: true, data: profile });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { user: req.user._id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!profile) return res.status(404).json({ success: false, message: 'Profile not found' });
    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = { getMyProfile, getProfileById, browseProfiles, createProfile, updateProfile };

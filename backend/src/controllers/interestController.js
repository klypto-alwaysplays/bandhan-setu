const Interest = require('../models/Interest');
const Profile = require('../models/Profile');

const sendInterest = async (req, res) => {
  try {
    const { receiverId } = req.body;
    if (receiverId === req.user._id.toString())
      return res.status(400).json({ success: false, message: 'Cannot send interest to yourself' });

    const exists = await Interest.findOne({ sender: req.user._id, receiver: receiverId });
    if (exists) return res.status(400).json({ success: false, message: 'Interest already sent' });

    const interest = await Interest.create({ sender: req.user._id, receiver: receiverId });
    res.status(201).json({ success: true, data: interest });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getMyInterests = async (req, res) => {
  try {
    const [sent, received] = await Promise.all([
      Interest.find({ sender: req.user._id }).populate({
        path: 'receiver',
        select: '_id',
      }),
      Interest.find({ receiver: req.user._id }).populate({
        path: 'sender',
        select: '_id',
      }),
    ]);

    const sentWithProfiles = await Promise.all(
      sent.map(async (i) => {
        const profile = await Profile.findOne({ user: i.receiver._id });
        return { ...i.toJSON(), receiverProfile: profile };
      })
    );

    const receivedWithProfiles = await Promise.all(
      received.map(async (i) => {
        const profile = await Profile.findOne({ user: i.sender._id });
        return { ...i.toJSON(), senderProfile: profile };
      })
    );

    res.status(200).json({ success: true, data: { sent: sentWithProfiles, received: receivedWithProfiles } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const respondToInterest = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['accepted', 'rejected'].includes(status))
      return res.status(400).json({ success: false, message: 'Status must be accepted or rejected' });

    const interest = await Interest.findOne({ _id: req.params.id, receiver: req.user._id });
    if (!interest) return res.status(404).json({ success: false, message: 'Interest not found' });

    interest.status = status;
    await interest.save();
    res.status(200).json({ success: true, data: interest });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = { sendInterest, getMyInterests, respondToInterest };

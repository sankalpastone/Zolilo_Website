const express  = require('express');
const User     = require('../models/User');
const Business = require('../models/Business');
const { Conversation, Customer } = require('../models/Conversation');
const { protect, adminOnly } = require('../middleware/auth');
const router   = express.Router();

router.use(protect, adminOnly);

// GET /api/admin/stats
router.get('/stats', async (req, res) => {
  try {
    const [users, businesses, conversations, customers] = await Promise.all([
      User.countDocuments({ role: 'owner' }),
      Business.countDocuments(),
      Conversation.countDocuments(),
      Customer.countDocuments(),
    ]);
    const guestHouses = await Business.countDocuments({ category: 'guest_house' });
    const salons      = await Business.countDocuments({ category: 'salon' });
    res.json({ success: true, data: { users, businesses, conversations, customers, guestHouses, salons } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/admin/businesses
router.get('/businesses', async (req, res) => {
  try {
    const businesses = await Business.find().populate('ownerId', 'name email').sort('-createdAt');
    res.json({ success: true, data: businesses });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/admin/users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find({ role: 'owner' }).select('-password').sort('-createdAt');
    res.json({ success: true, data: users });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;

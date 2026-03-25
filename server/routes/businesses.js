const express  = require('express');
const Business = require('../models/Business');
const { protect } = require('../middleware/auth');
const router   = express.Router();

// GET /api/businesses — owner's businesses
router.get('/', protect, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { ownerId: req.user._id };
    const businesses = await Business.find(filter).populate('ownerId', 'name email').sort('-createdAt');
    res.json({ success: true, data: businesses });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/businesses — create
router.post('/', protect, async (req, res) => {
  try {
    const { name, category } = req.body;
    if (!name || !category) return res.status(400).json({ error: 'name and category required' });
    const biz = await Business.create({ name, category, ownerId: req.user._id });
    res.status(201).json({ success: true, data: biz });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE /api/businesses/:id
router.delete('/:id', protect, async (req, res) => {
  try {
    const biz = await Business.findOneAndDelete({ _id: req.params.id, ownerId: req.user._id });
    if (!biz) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;

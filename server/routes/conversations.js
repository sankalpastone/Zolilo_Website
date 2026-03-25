const express  = require('express');
const Business = require('../models/Business');
const { Customer, Conversation } = require('../models/Conversation');
const { protect }    = require('../middleware/auth');
const { sendWhatsApp } = require('../services/whatsapp');
const router   = express.Router();

// GET /api/conversations?businessId=xxx
router.get('/', protect, async (req, res) => {
  try {
    const { businessId } = req.query;
    const filter = businessId ? { businessId } : {};
    const convs = await Conversation.find(filter)
      .sort('-lastMessage').limit(100);
    res.json({ success: true, data: convs });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/conversations/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const conv = await Conversation.findById(req.params.id);
    if (!conv) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, data: conv });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// POST /api/conversations/send — manual send from dashboard
router.post('/send', protect, async (req, res) => {
  try {
    const { businessId, phoneNumber, text } = req.body;
    if (!businessId || !phoneNumber || !text)
      return res.status(400).json({ error: 'businessId, phoneNumber, text required' });

    await sendWhatsApp(phoneNumber, text);

    // Save to conversation
    let customer = await Customer.findOne({ phoneNumber, businessId });
    if (!customer) customer = await Customer.create({ phoneNumber, businessId });

    let conv = await Conversation.findOne({ customerId: customer._id, businessId });
    if (!conv) conv = await Conversation.create({ customerId: customer._id, businessId, phoneNumber, messages: [] });

    const msg = { sender: 'business', text, timestamp: new Date() };
    conv.messages.push(msg);
    conv.lastMessage = new Date();
    await conv.save();

    // Emit via socket
    req.app.get('io').to(businessId).emit('new_message', { conversationId: conv._id, message: msg });

    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// GET /api/conversations/stats/:businessId
router.get('/stats/:businessId', protect, async (req, res) => {
  try {
    const { businessId } = req.params;
    const total     = await Conversation.countDocuments({ businessId });
    const customers = await Customer.countDocuments({ businessId });
    res.json({ success: true, data: { total, customers } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

module.exports = router;

const express  = require('express');
const Business = require('../models/Business');
const { Customer, Conversation } = require('../models/Conversation');
const { runFlow }      = require('../flows');
const { sendWhatsApp, markRead } = require('../services/whatsapp');
const router   = express.Router();

// GET /webhook — Meta verification
router.get('/', (req, res) => {
  const { 'hub.mode': mode, 'hub.verify_token': token, 'hub.challenge': challenge } = req.query;
  if (mode === 'subscribe' && token === process.env.VERIFY_TOKEN) {
    console.log('✅ Webhook verified');
    return res.send(challenge);
  }
  res.status(403).json({ error: 'Forbidden' });
});

// POST /webhook — Incoming messages
router.post('/', async (req, res) => {
  res.sendStatus(200);
  try {
    const body = req.body;
    if (body.object !== 'whatsapp_business_account') return;

    const value = body.entry?.[0]?.changes?.[0]?.value;
    if (!value?.messages?.length) return;

    const msg           = value.messages[0];
    const phoneNumberId = value.metadata?.phone_number_id;
    const from          = msg.from;
    const text          = msg.text?.body || '';

    if (msg.type !== 'text') return;

    await markRead(msg.id);
    console.log(`📥 From ${from}: "${text}"`);

    // Find business by phoneNumberId — use first active business as fallback for demo
    let business = await Business.findOne({ phoneNumberId, isActive: true });
    if (!business) business = await Business.findOne({ isActive: true });
    if (!business) { console.warn('No active business found'); return; }

    // Get or create customer
    let customer = await Customer.findOne({ phoneNumber: from, businessId: business._id });
    if (!customer) customer = new Customer({ phoneNumber: from, businessId: business._id });

    // Run flow engine
    const reply = await runFlow(customer, business, text);
    await customer.save();

    // Save conversation
    let conv = await Conversation.findOne({ customerId: customer._id, businessId: business._id });
    if (!conv) {
      conv = new Conversation({ customerId: customer._id, businessId: business._id, phoneNumber: from, messages: [] });
    }
    const userMsg = { sender: 'user', text, timestamp: new Date() };
    const botMsg  = { sender: 'bot',  text: reply, timestamp: new Date() };
    conv.messages.push(userMsg, botMsg);
    conv.lastMessage = new Date();
    await conv.save();

    // Send reply
    await sendWhatsApp(from, reply);

    // Real-time update via socket
    req.app.get('io').to(business._id.toString()).emit('new_message', {
      conversationId: conv._id,
      phoneNumber: from,
      messages: [userMsg, botMsg],
    });

  } catch (e) {
    console.error('❌ Webhook error:', e.message);
  }
});

module.exports = router;

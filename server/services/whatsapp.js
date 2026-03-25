const axios = require('axios');

const GRAPH = 'https://graph.facebook.com/v18.0';

const sendWhatsApp = async (to, text) => {
  const res = await axios.post(
    `${GRAPH}/${process.env.PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'text',
      text: { preview_url: false, body: text },
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json',
      },
    }
  );
  return res.data;
};

const markRead = async (msgId) => {
  try {
    await axios.post(`${GRAPH}/${process.env.PHONE_NUMBER_ID}/messages`,
      { messaging_product: 'whatsapp', status: 'read', message_id: msgId },
      { headers: { Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}` } }
    );
  } catch { /* non-critical */ }
};

module.exports = { sendWhatsApp, markRead };

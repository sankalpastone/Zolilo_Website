/**
 * Salon Flow
 * States: START → MAIN_MENU → SELECT_DATE → SELECT_TIME → CONFIRM
 */

const SERVICES = { '1': 'Haircut', '2': 'Facial', '3': 'Spa', '4': 'Hair Coloring' };
const SLOTS    = { '1': '10:00 AM', '2': '12:00 PM', '3': '2:00 PM', '4': '4:00 PM', '5': '6:00 PM' };

const run = async (customer, input) => {
  const state = customer.flowState;
  const norm  = input.trim().toLowerCase();

  if (['hi','hello','hey','start','menu'].includes(norm)) {
    customer.flowState = 'MAIN_MENU';
    customer.flowData  = {};
    return `💇 Welcome to *${customer._businessName || 'our Salon'}*!\n\nChoose your service:\n\n1️⃣  Haircut\n2️⃣  Facial\n3️⃣  Spa\n4️⃣  Hair Coloring`;
  }

  switch (state) {
    case 'MAIN_MENU':
      if (SERVICES[norm]) {
        customer.flowData.service = SERVICES[norm];
        customer.flowState = 'SELECT_DATE';
        return `✅ *${SERVICES[norm]}* selected!\n\n📅 Enter your preferred date:\n(Format: DD-MM-YYYY)`;
      }
      return `Please choose 1–4 for a service.\n\n1️⃣ Haircut  2️⃣ Facial  3️⃣ Spa  4️⃣ Hair Coloring`;

    case 'SELECT_DATE':
      if (input.trim().length >= 6) {
        customer.flowData.date = input.trim();
        customer.flowState = 'SELECT_TIME';
        return `🕐 Choose a time slot:\n\n1️⃣  10:00 AM\n2️⃣  12:00 PM\n3️⃣  2:00 PM\n4️⃣  4:00 PM\n5️⃣  6:00 PM`;
      }
      return `Please enter a valid date (DD-MM-YYYY).`;

    case 'SELECT_TIME':
      if (SLOTS[norm]) {
        customer.flowData.time = SLOTS[norm];
        customer.flowState = 'CONFIRM';
        return `📋 *Appointment Summary:*\n\n💆  Service: ${customer.flowData.service}\n📅  Date: ${customer.flowData.date}\n🕐  Time: ${customer.flowData.time}\n\nReply *YES* to confirm or *NO* to cancel.`;
      }
      return `Choose a slot 1–5.`;

    case 'CONFIRM':
      if (norm === 'yes' || norm === 'y') {
        customer.flowState = 'START';
        const ref = Math.random().toString(36).slice(2,8).toUpperCase();
        customer.flowData = {};
        return `🎉 *Appointment Confirmed!*\n\nRef: *${ref}*\nWe look forward to seeing you!\n\nType *hi* to book again.`;
      }
      if (norm === 'no' || norm === 'n') {
        customer.flowState = 'START';
        return `❌ Appointment cancelled.\n\nType *hi* to start over.`;
      }
      return `Reply *YES* to confirm or *NO* to cancel.`;

    default:
      customer.flowState = 'MAIN_MENU';
      return `💇 Choose your service:\n1️⃣ Haircut  2️⃣ Facial  3️⃣ Spa  4️⃣ Hair Coloring`;
  }
};

module.exports = { run };

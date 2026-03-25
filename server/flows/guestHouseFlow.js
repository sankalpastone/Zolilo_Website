/**
 * Guest House Flow
 * States: START → MAIN_MENU → BOOK_ROOM_TYPE → BOOK_DATE → BOOK_CONFIRM
 *       | ENQUIRY
 */

const run = async (customer, input) => {
  const state = customer.flowState;
  const norm  = input.trim().toLowerCase();

  if (['hi','hello','hey','start','menu'].includes(norm)) {
    customer.flowState = 'MAIN_MENU';
    customer.flowData  = {};
    return `🌿 Welcome to *${customer._businessName || 'our Guest House'}*!\n\nHow can we help you?\n\n1️⃣  Book a Room\n2️⃣  Enquiry`;
  }

  switch (state) {
    case 'MAIN_MENU':
      if (norm === '1') {
        customer.flowState = 'BOOK_ROOM_TYPE';
        return `🛏️ *Choose Room Type:*\n\n1️⃣  Standard — ₹1,200/night\n2️⃣  Premium — ₹2,000/night\n3️⃣  Suite — ₹3,500/night`;
      }
      if (norm === '2') {
        customer.flowState = 'START';
        return `📞 For enquiries, call us at +91-9876543210 or email: info@guesthouse.com\n\nType *hi* to return to menu.`;
      }
      return `Please reply *1* for Book a Room or *2* for Enquiry.\n\nType *hi* for main menu.`;

    case 'BOOK_ROOM_TYPE':
      const rooms = { '1': 'Standard', '2': 'Premium', '3': 'Suite' };
      if (rooms[norm]) {
        customer.flowData.roomType = rooms[norm];
        customer.flowState = 'BOOK_DATE';
        return `✅ *${rooms[norm]} Room* selected.\n\n📅 Please enter your *check-in date*:\n(Format: DD-MM-YYYY, e.g. 25-12-2024)`;
      }
      return `Please choose 1, 2, or 3 for room type.`;

    case 'BOOK_DATE':
      if (input.trim().length >= 6) {
        customer.flowData.date = input.trim();
        customer.flowState = 'BOOK_CONFIRM';
        return `📋 *Booking Summary:*\n\n🛏️  Room: ${customer.flowData.roomType}\n📅  Check-in: ${customer.flowData.date}\n\nReply *YES* to confirm or *NO* to cancel.`;
      }
      return `Please enter a valid date (DD-MM-YYYY).`;

    case 'BOOK_CONFIRM':
      if (norm === 'yes' || norm === 'y') {
        customer.flowState = 'START';
        const ref = Math.random().toString(36).slice(2,8).toUpperCase();
        customer.flowData = {};
        return `🎉 *Booking Confirmed!*\n\nReference: *${ref}*\nOur team will contact you shortly.\n\nType *hi* anytime to start again.`;
      }
      if (norm === 'no' || norm === 'n') {
        customer.flowState = 'START';
        return `❌ Booking cancelled.\n\nType *hi* to start over.`;
      }
      return `Reply *YES* to confirm or *NO* to cancel.`;

    default:
      customer.flowState = 'MAIN_MENU';
      return `🌿 Welcome! Reply *1* to Book a Room or *2* for Enquiry.`;
  }
};

module.exports = { run };

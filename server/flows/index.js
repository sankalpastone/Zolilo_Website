const guestHouseFlow = require('./guestHouseFlow');
const salonFlow      = require('./salonFlow');

const runFlow = async (customer, business, messageText) => {
  customer._businessName = business.name;
  switch (business.category) {
    case 'guest_house': return guestHouseFlow.run(customer, messageText);
    case 'salon':       return salonFlow.run(customer, messageText);
    default: return `Hello! How can we help you today? Type *hi* to start.`;
  }
};

module.exports = { runFlow };

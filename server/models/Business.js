const mongoose = require('mongoose');

const BusinessSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  category: { type: String, enum: ['guest_house', 'salon'], required: true },
  ownerId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  phoneNumberId: { type: String, default: process.env.PHONE_NUMBER_ID || '' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Business', BusinessSchema);

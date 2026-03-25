const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  phoneNumber: { type: String, required: true },
  businessId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  flowState:   { type: String, default: 'START' },
  flowData:    { type: Object, default: {} },
  name:        { type: String, default: null },
}, { timestamps: true });

CustomerSchema.index(
  { phoneNumber: 1, businessId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      phoneNumber: { $exists: true, $ne: null }
    }
  }
);

const MessageSchema = new mongoose.Schema({
  sender:    { type: String, enum: ['user', 'bot', 'business'], required: true },
  text:      { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const ConversationSchema = new mongoose.Schema({
  customerId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  businessId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true },
  phoneNumber: { type: String, required: true },
  messages:    [MessageSchema],
  lastMessage: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = {
  Customer:     mongoose.model('Customer', CustomerSchema),
  Conversation: mongoose.model('Conversation', ConversationSchema),
};

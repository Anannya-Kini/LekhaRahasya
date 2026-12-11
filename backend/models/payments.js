const mongoose = require('mongoose');


const paymentSchema = new mongoose.Schema({
  mode: {
    type: String,
    enum: ['UPI', 'Card','NetBanking'],
    required: true
  },
  name: String,
  email: String,
  upiId: String,
  screenshot: String,
  cardNumber: String,
  expiry: String,
  cvv: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { collection: 'payments' });

module.exports = mongoose.model('Payment', paymentSchema);

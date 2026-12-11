//paymentRoutes.js
const express = require('express');
const router = express.Router(); 
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const Payment = require('../models/payments');

// Create uploads directory if not exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// Multer config for UPI screenshot
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, `screenshot-${Date.now()}${path.extname(file.originalname)}`);
  }
});
const upload = multer({ storage });


// ✅ Handle UPI Payment
router.post('/upi', upload.single('screenshot'), async (req, res) => {
  try {
    const { name, email, upiId } = req.body;
    const screenshot = req.file ? req.file.filename : '';

    const newPayment = new Payment({
      name,
      email,
      mode: 'UPI',
      upiId,
      screenshot
    });

    await newPayment.save();
    res.json({ success: true });
  } catch (err) {
    console.error('UPI Payment Error:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});


// ✅ Handle Card Payment
router.post('/card', async (req, res) => {
  try {
    const { name, email, cardNumber, cardHolder, expiry, cvv } = req.body;

    const newPayment = new Payment({
      name,
      email,
      mode: 'Card',
      cardNumber,
      cardHolder,
      expiry,
      cvv
    });

    await newPayment.save();
    res.json({ success: true });
  } catch (err) {
    console.error('Card Payment Error:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});


// ✅ Handle Net Banking Payment
router.post('/netbanking', async (req, res) => {
  try {
    const { name, email, bankName } = req.body;

    const newPayment = new Payment({
      name,
      email,
      mode: 'NetBanking',
      bankName
    });

    await newPayment.save();
    res.json({ success: true });
  } catch (err) {
    console.error('NetBanking Payment Error:', err);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;

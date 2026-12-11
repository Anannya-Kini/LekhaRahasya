const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    title: String,
    content: String,
    qrCodeData: String,
    isPrivate: Boolean,
    createdAt: { type: Date, default: Date.now }
}, { collection: 'blogss' });

module.exports = mongoose.model('Blog', blogSchema);

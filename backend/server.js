require('dotenv').config();
const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// ✅ MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
    dbName: 'lekhrahasya',
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

// ✅ Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
  
// ✅ Serve Static Files
app.use(express.static(path.join(__dirname, '../frontend')));

// ✅ HTML Page Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/login.html'));
});

app.get('/blog', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/blog.html'));
});

app.get('/read', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/view.html'));
});

app.get('/payment', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/payment.html'));
});

// ✅ API Routes
const authRoutes = require('./routes/authRoutes');        // ⬅️ Handles login/register
const blogRoutes = require('./routes/blogRoutes');        // ⬅️ Handles blog logic
const paymentRoutes = require('./routes/paymentRoutes');  // ⬅️ Handles payment (new)

app.use('/auth', authRoutes);
app.use('/blogss', blogRoutes);
app.use('/payments', paymentRoutes); // ✅ Matches frontend form POST

// ✅ Start Server
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

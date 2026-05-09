const express = require('express');
const cors    = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// ── Middleware
app.use(cors({ origin: '*' }));  
app.use(express.json());

// ── DB
connectDB();

// ── Routes
app.use('/api/contact', require('./routes/contact.route'));

// ── Health check
app.get('/', (req, res) => res.json({ status: 'Server is running ✅' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

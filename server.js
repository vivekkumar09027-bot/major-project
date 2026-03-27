/**
 * StudyMind AI — Backend Server
 * Node.js + Express + MongoDB
 * 
 * Run: npm install && npm start
 */

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/studymind';
let mongoConnected = false;

// ─── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend in production
app.use(express.static(path.join(__dirname, 'public')));

// ─── Database Connection ───────────────────────────────────────
mongoose.connect(MONGO_URI)
  .then(() => {
    mongoConnected = true;
    console.log('✅ MongoDB connected:', MONGO_URI);
  })
  .catch(err => {
    mongoConnected = false;
    console.error('❌ MongoDB connection error:', err.message || err);
  });

// If Mongo is down, keep the server running so the frontend works.
// API endpoints will respond with 503 until MongoDB is available.
app.use('/api', (req, res, next) => {
  if (!mongoConnected) {
    return res.status(503).json({
      success: false,
      message: 'MongoDB is not connected yet. Start MongoDB or update `MONGO_URI`.',
    });
  }
  next();
});

// ─── Routes ───────────────────────────────────────────────────
app.use('/api/subjects',  require('./routes/subjects'));
app.use('/api/tasks',     require('./routes/tasks'));
app.use('/api/sessions',  require('./routes/sessions'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/ai',        require('./routes/ai'));

// SPA fallback
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`🚀 StudyMind AI server running on http://localhost:${PORT}`);
});

module.exports = app;

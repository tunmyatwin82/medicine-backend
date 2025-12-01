const express = require('express');
const mongoose = require('mongoose'); // ဒီလိုင်းကို ထည့်ပါ
require('dotenv').config();

const app = express();

// Environment variables တွေကို စစ်ကြည့်ပါ
console.log('MONGODB_URI:', process.env.MONGODB_URI);
console.log('PORT:', process.env.PORT);
console.log('NODE_ENV:', process.env.NODE_ENV);

// MongoDB Connection
console.log('🔄 Connecting to MongoDB...');
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully');
  })
  .catch((error) => {
    console.log('❌ MongoDB Connection Error:', error.message);
  });

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Medicine Store API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
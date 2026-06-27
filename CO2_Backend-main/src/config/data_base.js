const mongoose = require('mongoose');
require('dotenv').config();

const db = process.env.DB_CONFIG_STRING; 

async function Main() { 
  try {
    await mongoose.connect(db, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected to "user" database');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    throw error;
  }
}

module.exports = Main;

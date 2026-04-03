const mongoose = require('mongoose');
const dotenv = require('dotenv');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/clothing_management', {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of default 30s
      connectTimeoutMS: 10000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    // Do not exit process in dev; allow retries from the pool if needed
    // process.exit(1);
  }
};

module.exports = connectDB;

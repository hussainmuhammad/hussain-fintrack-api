const mongoose = require('mongoose');
const config = require('../config');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_USER || !process.env.MONGODB_PASSWORD) {
      throw new Error('MONGODB_USER and MONGODB_PASSWORD environment variables are required');
    }
    
    await mongoose.connect(config.mongoURI);
    console.log('Connected to the database');
  } catch (err) {
    console.log(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Set a very short connection timeout so it falls back quickly if offline
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/trinity-organics', {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    global.useMockDB = false;
  } catch (error) {
    console.error(`Database Connection Warning: ${error.message}`);
    console.log('⚠️ MongoDB is unavailable. Falling back to local offline JSON database!');
    global.useMockDB = true;
  }
};

module.exports = connectDB;

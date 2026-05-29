const mongoose = require('mongoose');
const { MONGO_URI } = require('./env');

const connectDB = async () => {
  if (!MONGO_URI) {
    console.error(
      '[Database] MONGO_URI is not set. Add MONGO_URI to server/.env and restart the server.'
    );
    return false;
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('[Database] Connected to MongoDB');
    return true;
  } catch (error) {
    console.error('[Database] Connection failed:', error.message);
    return false;
  }
};

module.exports = connectDB;

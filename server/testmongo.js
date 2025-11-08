const mongoose = require('mongoose');
require('dotenv').config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected successfully!');
    await mongoose.connection.close();
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
  }
})();

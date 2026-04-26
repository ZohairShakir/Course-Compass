const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Error: ${error.message}`);
    console.log('Please ensure MongoDB is running or provide a valid MONGO_URI in .env');
    // We don't exit here so the server can at least respond with error messages instead of being dead
  }
};

module.exports = connectDB;
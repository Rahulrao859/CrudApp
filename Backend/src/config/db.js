const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    console.error('⚠️  Please set a valid MONGO_URI in your .env file');
    console.error('   Local: mongodb://localhost:27017/primetrade');
    console.error('   Atlas: mongodb+srv://<user>:<pass>@cluster.mongodb.net/primetrade');
    // Don't exit — let server run so routes respond with 500 if DB is needed
  }
};

module.exports = connectDB;

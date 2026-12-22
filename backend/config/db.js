import mongoose from 'mongoose';

/**
 * Establishes a MongoDB connection using MONGO_URI from environment variables.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI?.trim();

  if (!mongoUri) {
    console.warn('MongoDB connection skipped: MONGO_URI is not set in .env');
    return null;
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn(
      'Server continuing without MongoDB persistence. Check Atlas Network Access IP whitelist if needed.'
    );
    return null;
  }
};

export default connectDB;

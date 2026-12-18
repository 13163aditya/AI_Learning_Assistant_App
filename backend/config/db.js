import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI?.trim();
  try {
    if (!uri) {
      throw new Error('MONGODB_URI is not set in backend/.env');
    }
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    if (error.message.toLowerCase().includes('bad auth')) {
      try {
        const parsed = new URL(uri.replace('mongodb+srv://', 'https://'));
        console.error(
          `Auth failed for database user "${decodeURIComponent(parsed.username)}" on cluster "${parsed.host}".`
        );
      } catch {
        // ignore URL parse error
      }
      console.error(
        'Check MongoDB Atlas -> Security -> Database Access: verify exact username (case-sensitive), reset password, click "Update User", and update backend/.env.'
      );
    }
    process.exit(1);
  }
};

export default connectDB;

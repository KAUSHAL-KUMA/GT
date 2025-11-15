import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const mongoUrl = process.env.MONGO_URL;
        
        if (!mongoUrl) {
            console.error('❌ MONGO_URL is not defined in environment variables');
            console.error('Please set MONGO_URL in your .env file');
            process.exit(1);
        }

        const conn = await mongoose.connect(mongoUrl);
        console.log(`✅ Connected to MongoDB: ${conn.connection.host}`);
        console.log(`📊 Database: ${conn.connection.name}`);
    } catch (error) {
        console.error('❌ Database connection error:', error.message);
        console.error('Please check your MONGO_URL and ensure MongoDB is running');
        // Don't exit in development - allow server to start but log the error
        if (process.env.NODE_ENV === 'production') {
            process.exit(1);
        }
    }
};

export default connectDB;
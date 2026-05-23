import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Successfully connected to MongoDB.");
    } catch (error) {
        console.errror("Error connecting to MongoDB.");
        process.exit(0);
    };
};
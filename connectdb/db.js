import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("database Connected successfully🎉");
  } catch (error) {
    console.log("Database connection error:", error.message);
    throw error;
  }
};
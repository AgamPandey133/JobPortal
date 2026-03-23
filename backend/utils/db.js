import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not set. Add it in backend/.env");
    }
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("mongodb connected successfully");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
export default connectDB;

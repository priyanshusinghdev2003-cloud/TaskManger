import mongoose, { mongo } from "mongoose";
import { MONGODB_URI } from "../utils/constant.js";

const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI).then(() => {
      console.log("Connected to MongoDB", mongoose.connection.host);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

export default connectDB;

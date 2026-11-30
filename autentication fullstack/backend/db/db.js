import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MODUL_URI
    );
    console.log("db connected")
  } catch (error) {
    console.log(error.message);
    
  }
};

export default connectDB

import mongoose from "mongoose";

let isConnect = false;
const connectDB = async () => {
  if (isConnect) {
    console.log("DB already connected");
    return;
  }
  try {
    await mongoose.connect(process.env.MODUL_URI);
    isConnect = true;
    console.log("db connect");
  } catch (error) {}
};

export default connectDB;

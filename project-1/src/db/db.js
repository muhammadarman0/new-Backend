import mongoose from "mongoose";

let isConnect = false;
const connectDB = async () => {
  if (isConnect) {
    console.log("DB already connected");
    return;
  }
  try {
    const con = await mongoose.connect(process.env.MODUL_URI);
    isConnect = true;
    console.log("DB Connected =>", con.connection.host);
  } catch (error) {
    console.log("DB Connection Error =>", error);
  }
};

export default connectDB;

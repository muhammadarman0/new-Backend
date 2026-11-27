import mongoose from "mongoose";


const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MODUL_URI);
    console.log("db connect successfully");
    
  } catch (error) {
    console.log(error.message);
    
  }
};

export default connectDB

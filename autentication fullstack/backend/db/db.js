import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://armandevs74_db_user:RKTxZ9dzX8csO4E3@cluster0.mrdmwhd.mongodb.net/",
    );
    console.log("db connected")
  } catch (error) {
    console.log(error.message);
    
  }
};

export default connectDB

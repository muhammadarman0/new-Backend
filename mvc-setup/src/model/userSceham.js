import mongoose from "mongoose";

const userScehma = new mongoose.Schema({
    name:String,
    email:{
        unique:true,
        require:true,
        type:String
    },
    password:{
        require:true,
        type:String
    }

})

const User = mongoose.model("users", userScehma)

export default User
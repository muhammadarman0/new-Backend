import User from "../model/userSceham.js"
import { errHandler, successHandler } from "../utils/responseHandler.js"

const user = async (req,res)=>{
    try {
        const readUser = await User.find();
        successHandler(200,true,"read users",res,readUser)

    } catch (error) {
        errHandler(400,false,"baad users",res)
        
    }
}

export {user}
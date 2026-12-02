import express from "express"
import { deleteUser, updateUser, user } from "../controller/userController.js"

const userRoutes = express.Router()

userRoutes.get("/",user)
userRoutes.put("/updateUser",updateUser)
userRoutes.delete("/",deleteUser)


export default userRoutes
import express from "express"
import { deleteUser, updateUser, user } from "../controller/userController.js"

const userRoutes = express.Router()

userRoutes.get("/",user)
userRoutes.put("/:id",updateUser)
userRoutes.delete("/:id",deleteUser)


export default userRoutes
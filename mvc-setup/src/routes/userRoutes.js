import express from "express"
import { user } from "../controller/userController.js"

const userRoutes = express.Router()

userRoutes.get("/",user)


export default userRoutes
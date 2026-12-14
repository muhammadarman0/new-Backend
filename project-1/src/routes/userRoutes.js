import express from "express";
import {
  signup,
  updateUser,
  deleteUser,
  getMe,
} from "../controller/userController.js";
import { validateUser } from "../middleware/middleware.js";
import { authRoutes } from "./authRoutes.js";

const userRoutes = express.Router();

userRoutes.post("/signup", signup);

userRoutes.put("/", validateUser, updateUser);
userRoutes.delete("/", validateUser, deleteUser);
userRoutes.get("/me", validateUser, getMe);
export default userRoutes;

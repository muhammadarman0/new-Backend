import express from "express";
import {
  resendOTP,
  verifyOTP,
  forgotPasswordOTP,
  updatePassword,
  login,
} from "../controller/authController.js";

const authRoutes = express.Router();

authRoutes.post("/resend-otp", resendOTP);
authRoutes.post("/verify-otp", verifyOTP);
authRoutes.post("/forgotPasswordOTP", forgotPasswordOTP);
authRoutes.post("/updatePassword", updatePassword);
authRoutes.post("/", login);

export { authRoutes };

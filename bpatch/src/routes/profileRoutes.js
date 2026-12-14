import express from "express";
import { validateUser } from "../middleware/middleware.js";
import { getFeed, getProfile } from "../controller/profileController.js";

const profileRoutes = express.Router();
profileRoutes.use(validateUser);

profileRoutes.get("/feed", getFeed);
profileRoutes.get("/:userId", getProfile);

export { profileRoutes };

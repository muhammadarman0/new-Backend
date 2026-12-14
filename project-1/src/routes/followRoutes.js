import express from "express";
import { validateUser } from "../middleware/middleware.js";
import {
  toggleFollow,
  getFollowers,
  getFollowing,
  getStats,
} from "../controller/followController.js";

const followRoutes = express.Router();
followRoutes.use(validateUser);

followRoutes.post("/:userId", toggleFollow);
followRoutes.get("/:userId/followers", getFollowers);
followRoutes.get("/:userId/following", getFollowing);
followRoutes.get("/:userId/stats", getStats);

export { followRoutes };

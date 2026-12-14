import express from "express";
import { validateUser } from "../middleware/middleware.js";
import {
  toggleLike,
  getLikes,
  myLikedProducts,
  likesSummary,
} from "../controller/likeController.js";

const likeRoutes = express.Router();
likeRoutes.use(validateUser);

likeRoutes.get("/summary", likesSummary);
likeRoutes.get("/my", myLikedProducts);
likeRoutes.post("/:productId", toggleLike);
likeRoutes.get("/:productId", getLikes);

export { likeRoutes };

import express from "express";
import { validateUser } from "../middleware/middleware.js";
import { addComment, getComments, updateComment, deleteComment, commentsSummary } from "../controller/commentController.js";

const commentRoutes = express.Router();
commentRoutes.use(validateUser);

commentRoutes.get("/summary", commentsSummary);
commentRoutes.post("/product/:productId", addComment);
commentRoutes.get("/product/:productId", getComments);
commentRoutes.put("/:id", updateComment);
commentRoutes.delete("/:id", deleteComment);

export { commentRoutes };

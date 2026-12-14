import express from "express";
import { errorMiddleware } from "./middleware/middleware.js";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import { authRoutes } from "./routes/authRoutes.js";
import { productRoutes } from "./routes/productRoutes.js";
import cors from "cors";
import { likeRoutes } from "./routes/likeRoutes.js";
import { followRoutes } from "./routes/followRoutes.js";
import { commentRoutes } from "./routes/commentRoutes.js";
import { profileRoutes } from "./routes/profileRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
// const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

// User Routes
app.use("/api/users", userRoutes);
// auth Routes
app.use("/api/auth", authRoutes);
// Product Route

app.use("/api/product", productRoutes);

app.use("/api/likes", likeRoutes);
app.use("/api/follow", followRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/profile", profileRoutes);


app.use(errorMiddleware);

export default app;

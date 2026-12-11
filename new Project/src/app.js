import express from "express";
import { errorMiddleware } from "./middleware/middleware.js";
import dotenv from "dotenv";
import userRoutes from "./routes/userRoutes.js";
import connectDB from "./db/db.js";
import { authRoutes } from "./routes/authRoutes.js";
import { productRoutes } from "./routes/productRoutes.js";
import cors from "cors"

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors())
const port = process.env.PORT || 3000;


app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});


// User Routes
app.use("/api/users", userRoutes);
// auth Routes
app.use("/api/auth",authRoutes)
// Product Route

app.use("/api/product",productRoutes)

// Error Middleware

// Server + Database

  
  app.use(errorMiddleware);
// startServer();

export default app
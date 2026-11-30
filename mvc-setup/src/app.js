import express from "express";
import dotenv from "dotenv";
import authRouter from "./routes/authRoutes.js";
import connectDB from "./db/db.js";
import userRoutes from "./routes/userRoutes.js";
import cors from "cors"
const app = express();
dotenv.config();

app.use(express.json());

const SUCCESS_STATUS_CODE = 200
const port = process.env.PORT || 5500;
app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
  }),
);
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "true",
    message: "health is good",
  });
});

// authentication

app.use("/api/auth", authRouter);

// user

app.use("/api/user", userRoutes);

app.listen(port, () => {
  console.log(`server is listhening on port ${port}`);
  connectDB();
});

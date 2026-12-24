import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/mongoDB.js";
import { xss } from "express-xss-sanitizer";
import helmet from "helmet";
import mongoSanitize from "express-mongo-sanitize";
import { rateLimit } from 'express-rate-limit'

dotenv.config();

const app = express();
app.use(express.json());
app.use(xss());
app.use(mongoSanitize());
app.use(helmet());
const port = process.env.PORT || 3000;

const limiter = (min,limit) => {
   return rateLimit({
    windowMs: min * 60 * 1000, // 15 minutes
    limit: limit, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
    standardHeaders: "draft-8", // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
    ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
    // store: ... , // Redis, Memcached, etc. See below.
  });
};

// app.use(rateLimit(limiter))

app.get("/", limiter(1, 2), (req, res) => {
  res.status(200).json({
    status: true,
    message: "added success", 
    body: req.body,
  });
});
// app.use("/api/upload",productRoutes)

app.listen(port, () => {
  console.log(`Server Running on port ${port}`);
  connectDB();
});

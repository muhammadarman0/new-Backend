import express from "express"
import dotenv from "dotenv"
import { authRoute } from "./routes/authRoute.js";
import connectDB from "./db/db.js";
import cors from "cors";

dotenv.config()

const app = express(); 

app.use(express.json())

const port = 5000;

app.use(
  cors({
    origin: ["http://localhost:5500", "http://127.0.0.1:5500"],
  }),
);

app.use("/api/auth",authRoute)

const startServer = ()=>{
    app.listen(port,()=>{
        console.log(`server is listhenig on port ${port}`);
        
        connectDB()
        
    })
}

startServer()
import dotenv from "dotenv";
import app from "./src/app.js"
import  connectDB  from "./src/db/db.js";
dotenv.config();

// connect database
await connectDB();

// export express app
export default app;

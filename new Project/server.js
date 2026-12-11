import dotenv from "dotenv";
dotenv.config();

import  app  from "./src/app.js";
import  connectDB  from "./src/db/db.js";

// connect database
await connectDB();

// export express app
export default app;

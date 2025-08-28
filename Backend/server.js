import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRoute from "./router/user.route.js";
import taskRoute from "./router/task.route.js";
import cookieParser from "cookie-parser";
dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.use(cookieParser());

// Import and use user routes
app.use("/api/v1/users", userRoute);
app.use("/api/v1/tasks", taskRoute);

export default app;

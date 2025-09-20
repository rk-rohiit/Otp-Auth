import express from "express";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connectDb } from "./db/dbConnection.js";
import { errorMiddleware } from "./middlewares/error.js";
import userRouter from "./routes/userRoutes.js";
import { removeUnverifiedAccounts } from "./automation/removeUnverifiedAccounts.js";

config();

export const app = express();

// Middlewares
app.use(
  cors({
    origin: [process.env.FRONTEND_URL || "http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/v1/user", userRouter);

// Default route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Application is configured and ready!",
  });
});

removeUnverifiedAccounts();
// Connect DB
connectDb();

// Error middleware (must be last)
app.use(errorMiddleware);

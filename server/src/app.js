
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";

const app = express();

// Security and middleware
app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to PriceTracker API"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "PriceTracker API is running",
    timestamp: new Date()
  });
});

// Authentication routes
app.use("/api/auth", authRoutes);

export default app;

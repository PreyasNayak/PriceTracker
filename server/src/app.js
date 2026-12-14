
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

// Import route files
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import alertRoutes from "./routes/alert.routes.js";

const app = express();

// --------------------
// MIDDLEWARE
// --------------------

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

// --------------------
// BASIC ROUTES
// --------------------

// Home route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to PriceTracker API"
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "PriceTracker API is running",
    timestamp: new Date()
  });
});

// --------------------
// API ROUTES
// --------------------

// Authentication routes
app.use("/api/auth", authRoutes);

// Product routes
app.use("/api/products", productRoutes);

// Alert routes
app.use("/api/alerts", alertRoutes);

export default app;

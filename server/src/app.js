
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.CLIENT_URL
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to PriceTracker API"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "PriceTracker API is running",
    timestamp: new Date()
  });
});

export default app;

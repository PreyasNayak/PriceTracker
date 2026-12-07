
import express from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";

import {
  register,
  login,
  getMe,
  logout
} from "../controllers/auth.controller.js";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

const router = express.Router();

// Limit repeated registration and login attempts
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false
});

// Registration validation
const registerSchema = z.object({
  name: z.string().trim().min(2).max(50),
  email: z.string().trim().email().transform(
    (value) => value.toLowerCase()
  ),
  password: z.string().min(8).max(72)
});

// Login validation
const loginSchema = z.object({
  email: z.string().trim().email().transform(
    (value) => value.toLowerCase()
  ),
  password: z.string().min(1).max(72)
});

// Routes
router.post(
  "/register",
  authLimiter,
  validate(registerSchema),
  register
);

router.post(
  "/login",
  authLimiter,
  validate(loginSchema),
  login
);

router.get("/me", protect, getMe);

router.post("/logout", logout);

export default router;

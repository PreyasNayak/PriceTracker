
import express from "express";

import protect from "../middleware/auth.middleware.js";

import {
  getAlerts,
  markAlertAsRead,
  markAllAlertsAsRead,
  deleteAlert
} from "../controllers/alert.controller.js";

const router = express.Router();

// All alert routes require authentication
router.use(protect);

// Get all alerts
router.get("/", getAlerts);

// Mark all alerts as read
router.patch("/read-all", markAllAlertsAsRead);

// Mark one alert as read
router.patch("/:id/read", markAlertAsRead);

// Delete one alert
router.delete("/:id", deleteAlert);

export default router;

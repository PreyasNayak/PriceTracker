
import Alert from "../models/Alert.js";

// ----------------------------------
// GET ALL ALERTS
// ----------------------------------
export const getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find({
      user: req.userId
    })
      .populate("product", "title imageUrl productUrl")
      .sort({ createdAt: -1 });

    const unreadCount = await Alert.countDocuments({
      user: req.userId,
      isRead: false
    });

    return res.status(200).json({
      success: true,
      count: alerts.length,
      unreadCount,
      alerts
    });
  } catch (error) {
    console.error("Get alerts error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch alerts"
    });
  }
};

// ----------------------------------
// MARK ONE ALERT AS READ
// ----------------------------------
export const markAlertAsRead = async (req, res) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      {
        $set: { isRead: true }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: "Alert not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Alert marked as read",
      alert
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid alert ID"
      });
    }

    console.error("Mark alert as read error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update alert"
    });
  }
};

// ----------------------------------
// MARK ALL ALERTS AS READ
// ----------------------------------
export const markAllAlertsAsRead = async (req, res) => {
  try {
    await Alert.updateMany(
      {
        user: req.userId,
        isRead: false
      },
      {
        $set: { isRead: true }
      }
    );

    return res.status(200).json({
      success: true,
      message: "All alerts marked as read"
    });
  } catch (error) {
    console.error("Mark all alerts as read error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update alerts"
    });
  }
};

export const deleteAlert = async (req, res) => {
  try {
    const alert = await Alert.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!alert) {
      return res.status(404).json({
        success: false,
        message: "Alert not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Alert deleted successfully"
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid alert ID"
      });
    }

    console.error("Delete alert error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete alert"
    });
  }
};

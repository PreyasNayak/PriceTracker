
import mongoose from "mongoose";

const alertSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true
    },

    message: {
      type: String,
      required: true,
      trim: true
    },

    currentPrice: {
      type: Number,
      required: true,
      min: 0
    },

    targetPrice: {
      type: Number,
      required: true,
      min: 0
    },

    currency: {
      type: String,
      enum: ["INR", "USD"],
      default: "INR"
    },

    isRead: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

alertSchema.index({ user: 1, createdAt: -1 });

const Alert = mongoose.model("Alert", alertSchema);

export default Alert;


import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150
    },

    productUrl: {
      type: String,
      required: true,
      trim: true
    },

    imageUrl: {
      type: String,
      default: ""
    },

    store: {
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
      default: "INR",
      enum: ["INR", "USD"]
    },

    isActive: {
      type: Boolean,
      default: true
    },

    lastCheckedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Prevent the same user from tracking the same URL twice
productSchema.index(
  { user: 1, productUrl: 1 },
  { unique: true }
);

// Useful for fetching a user's products
productSchema.index({ user: 1, createdAt: -1 });

const Product = mongoose.model("Product", productSchema);

export default Product;

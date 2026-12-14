
import mongoose from "mongoose";

const priceHistorySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    currency: {
      type: String,
      enum: ["INR", "USD"],
      default: "INR"
    },

    recordedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Efficiently retrieve a product's history in date order
priceHistorySchema.index({
  product: 1,
  recordedAt: 1
});

const PriceHistory = mongoose.model(
  "PriceHistory",
  priceHistorySchema
);

export default PriceHistory;

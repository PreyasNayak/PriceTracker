
import express from "express";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductPriceHistory
} from "../controllers/product.controller.js";

import {
  createProductSchema,
  updateProductSchema
} from "../utils/product.validation.js";

const router = express.Router();

// All product routes require authentication
router.use(protect);

// Create product
router.post(
  "/",
  validate(createProductSchema),
  createProduct
);

// Get all products
router.get("/", getProducts);

// Get a product's price history
router.get("/:id/history", getProductPriceHistory);

// Get one product
router.get("/:id", getProductById);

// Update product
router.patch(
  "/:id",
  validate(updateProductSchema),
  updateProduct
);

// Delete product
router.delete("/:id", deleteProduct);

export default router;

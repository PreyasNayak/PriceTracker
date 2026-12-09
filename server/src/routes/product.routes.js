
import express from "express";

import protect from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller.js";

import {
  createProductSchema,
  updateProductSchema
} from "../utils/product.validation.js";

const router = express.Router();

// All product routes require authentication
router.use(protect);

// CREATE
router.post(
  "/",
  validate(createProductSchema),
  createProduct
);

// READ ALL
router.get("/", getProducts);

// READ ONE
router.get("/:id", getProductById);

// UPDATE
router.patch(
  "/:id",
  validate(updateProductSchema),
  updateProduct
);

// DELETE
router.delete("/:id", deleteProduct);

export default router;


import Product from "../models/Product.js";
import PriceHistory from "../models/PriceHistory.js";
import { createPriceAlert } from "../services/alert.service.js";

// 1. Create a product
export const createProduct = async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      user: req.userId
    });

    // Record the initial price
    await PriceHistory.create({
      product: product._id,
      user: req.userId,
      price: product.currentPrice,
      currency: product.currency
    });

    // Check whether the target price has already been reached
    try {
      await createPriceAlert(product);
    } catch (alertError) {
      console.error("Price alert creation failed:", alertError);
    }

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This product URL is already being tracked"
      });
    }

    console.error("Create product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create product"
    });
  }
};


// 2. Get all products belonging to the logged-in user
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({
      user: req.userId
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {
    console.error("Get products error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products"
    });
  }
};


// 3. Get a single product
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    return res.status(200).json({
      success: true,
      product
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    console.error("Get product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product"
    });
  }
};


// 4. Update a product
export const updateProduct = async (req, res) => {
  try {
    const existingProduct = await Product.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Store old values before updating
    const oldPrice = existingProduct.currentPrice;
    const oldCurrency = existingProduct.currency;
    const oldTargetPrice = existingProduct.targetPrice;

    const updatedProduct = await Product.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      {
        $set: req.body
      },
      {
        new: true,
        runValidators: true
      }
    );

    // Record history if price or currency changed
    if (
      updatedProduct.currentPrice !== oldPrice ||
      updatedProduct.currency !== oldCurrency
    ) {
      await PriceHistory.create({
        product: updatedProduct._id,
        user: req.userId,
        price: updatedProduct.currentPrice,
        currency: updatedProduct.currency
      });
    }

    // Check whether target price was newly reached
    const wasTargetReached = oldPrice <= oldTargetPrice;

    const isTargetReached =
      updatedProduct.currentPrice <= updatedProduct.targetPrice;

    if (!wasTargetReached && isTargetReached) {
      try {
        await createPriceAlert(updatedProduct);
      } catch (alertError) {
        console.error(
          "Price alert creation failed:",
          alertError
        );
      }
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This product URL is already being tracked"
      });
    }

    console.error("Update product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update product"
    });
  }
};


// 5. Delete a product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    // Delete associated price history
    await PriceHistory.deleteMany({
      product: product._id,
      user: req.userId
    });

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    console.error("Delete product error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete product"
    });
  }
};


// 6. Get price history of a product
export const getProductPriceHistory = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      user: req.userId
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const history = await PriceHistory.find({
      product: product._id,
      user: req.userId
    }).sort({ recordedAt: 1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      history
    });

  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID"
      });
    }

    console.error("Get price history error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch price history"
    });
  }
};

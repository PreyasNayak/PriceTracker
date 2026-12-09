
import Product from "../models/Product.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const {
      title,
      productUrl,
      imageUrl,
      store,
      currentPrice,
      targetPrice,
      currency
    } = req.body;

    const product = await Product.create({
      user: req.userId,
      title,
      productUrl,
      imageUrl,
      store,
      currentPrice,
      targetPrice,
      currency
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You are already tracking this product"
      });
    }

    console.error("Create product error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to add product"
    });
  }
};

// GET ALL PRODUCTS OF LOGGED-IN USER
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
      message: "Unable to fetch products"
    });
  }
};

// GET SINGLE PRODUCT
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
      message: "Unable to fetch product"
    });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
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

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product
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
        message: "You are already tracking this product URL"
      });
    }

    console.error("Update product error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update product"
    });
  }
};

// DELETE PRODUCT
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
      message: "Unable to delete product"
    });
  }
};

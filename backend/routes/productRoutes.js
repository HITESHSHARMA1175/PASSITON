// backend/routes/productRoutes.js
const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProductBySlug,
  getSellerById,
  updateProduct,
  deleteProduct,
  getProducts,
  getProductByName,
  getMyProducts,
  blacklistProduct,
  removeBlacklistProduct,
  updateProductImages, // <- must be present
} = require("../controllers/productController");

const verifyToken = require("../middlewares/verifyToken");
const upload = require("../middlewares/multer");

// ---------- CREATE PRODUCT ----------
router.post(
  "/create-product",
  verifyToken,
  upload.array("images", 4),
  createProduct
);

// ---------- GET SELLER ----------
router.get("/get-seller/:id", getSellerById);

// ---------- UPDATE / DELETE ----------
router.put("/update-product/:id", verifyToken, updateProduct);
router.delete("/delete-product/:id", verifyToken, deleteProduct);

// ---------- UPDATE PRODUCT IMAGES ----------
router.put(
  "/update-product-images/:id",
  verifyToken,
  upload.array("images", 4),
  updateProductImages
);

// ---------- PUBLIC PRODUCTS ----------
router.get("/get-products", getProducts);
router.get("/get-product-by-slug/:slug", getProductBySlug);
router.get("/get-product-by-name/:name", getProductByName);

// ---------- MY PRODUCTS (LOGGED IN) ----------
router.get("/get-my-products", verifyToken, getMyProducts);

// ---------- BLACKLIST ----------
router.put("/blacklist-product/:id", verifyToken, blacklistProduct);
router.put("/remove-blacklist-product/:id", verifyToken, removeBlacklistProduct);

module.exports = router;

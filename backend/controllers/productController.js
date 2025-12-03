// backend/controllers/productController.js
const Product = require("../models/Product");
const User = require("../models/User");
const fs = require("fs");
const path = require("path");
const cloudinary = require("cloudinary").v2;

// Configure Cloudinary (reads from .env)
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

/**
 * Upload helper that works with multer disk storage (file.path)
 * or multer memory storage (file.buffer).
 */
function uploadFileToCloudinary(file, folder = "passiton/products") {
  return new Promise((resolve, reject) => {
    // If multer stored file on disk
    if (file.path) {
      cloudinary.uploader.upload(file.path, { folder }, (error, result) => {
        // remove local file after upload (best-effort)
        try { fs.unlinkSync(file.path); } catch (e) {}
        if (error) return reject(error);
        resolve(result);
      });
    } else if (file.buffer) {
      // multer memory storage
      const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
        if (error) return reject(error);
        resolve(result);
      });
      stream.end(file.buffer);
    } else {
      reject(new Error("No file data available for upload"));
    }
  });
}

// ---------- CREATE PRODUCT ----------
// inside backend/controllers/productController.js
exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      title,
      shortDescription,
      description,
      price,
      category,
      condition,
      location,
      color,
    } = req.body;

    const finalTitle = title || name;
    const finalDescription = description || shortDescription;

    if (!finalTitle || !finalDescription || !price) {
      return res.status(400).json({
        success: false,
        message: "Title, description and price are required",
      });
    }

    // ---------- IMAGES ----------
    // multer will place files in req.files (because route uses upload.array("images", 4))
    let imageArray = [];
    if (req.files && req.files.length > 0) {
      // Use local URLs that the app serves via app.use("/uploads", express.static(...))
      imageArray = req.files.map((f) => `/uploads/${f.filename}`);
    }

    // ---------- GENERATE UNIQUE SLUG ----------
    const baseSlug = finalTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const slug = `${baseSlug}-${Date.now().toString(36)}`;

    const product = await Product.create({
      title: finalTitle,
      description: finalDescription,
      price,
      category,
      condition,
      location,
      color,
      images: imageArray, // array of local paths
      seller: req.user._id,
      sellerPhone: req.user.phone,
      status: "PENDING",
      slug,
    });

    return res.status(201).json({
      success: true,
      message: "Product listed successfully | Pending approval",
      product,
    });
  } catch (err) {
    console.error("❌ Product creation error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error creating product",
      error: err && err.message ? err.message : String(err),
    });
  }
};


// ---------- GET ALL PRODUCTS (PUBLIC MARKETPLACE) ----------
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find({})
      .populate("seller", "fullname email phone")
      .sort({ createdAt: -1 });

    return res.json({ success: true, products });
  } catch (err) {
    console.error("Get products error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error fetching products" });
  }
};

// ---------- GET PRODUCT BY SLUG OR ID ----------
exports.getProductBySlug = async (req, res) => {
  try {
    const slugOrId = req.params.slug;

    const product = await Product.findOne({
      $or: [{ slug: slugOrId }, { _id: slugOrId }],
    }).populate("seller", "fullname email phone");

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    return res.json({ success: true, product });
  } catch (err) {
    console.error("Get product by slug error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error fetching product" });
  }
};

// ---------- GET PRODUCT BY NAME (SEARCH) ----------
exports.getProductByName = async (req, res) => {
  try {
    const name = req.params.name;
    const products = await Product.find({
      title: { $regex: name, $options: "i" },
      status: "APPROVED",
      isBlacklisted: false,
    }).sort({ createdAt: -1 });

    return res.json({ success: true, products });
  } catch (err) {
    console.error("Get product by name error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error searching products" });
  }
};

// ---------- GET SELLER BY ID ----------
exports.getSellerById = async (req, res) => {
  try {
    const seller = await User.findById(req.params.id).select(
      "fullname email phone"
    );
    if (!seller) {
      return res
        .status(404)
        .json({ success: false, message: "Seller not found" });
    }
    return res.json({ success: true, seller });
  } catch (err) {
    console.error("Get seller error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error fetching seller" });
  }
};

// ---------- GET MY PRODUCTS (DASHBOARD) ----------
exports.getMyProducts = async (req, res) => {
  try {
    const { category, search } = req.query;

    // Build query for optional filtering
    const query = { seller: req.user._id };
    if (category && category !== "all") query.category = category;
    if (search && search.trim() !== "") {
      const q = search.trim();
      query.$or = [
        { title: { $regex: q, $options: "i" } },
        { shortDescription: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    return res.json({ success: true, products });
  } catch (err) {
    console.error("Get my products error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error fetching my products" });
  }
};

// ---------- UPDATE PRODUCT (partial updates) ----------
exports.updateProduct = async (req, res) => {
  try {
    const { title, description, price, category, images, condition, location, status } = req.body;

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    if (
      product.seller.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Not allowed to edit this product" });
    }

    if (title) product.title = title;
    if (description) product.description = description;
    if (price) product.price = price;
    if (category) product.category = category;
    if (condition) product.condition = condition;
    if (location) product.location = location;
    if (status) product.status = status; // allow status update from dashboard if needed

    if (images) {
      let imageArray = [];
      if (Array.isArray(images)) imageArray = images;
      else if (typeof images === "string" && images.trim() !== "") {
        imageArray = [images];
      }
      product.images = imageArray;
    }

    // if owner updates, optionally set to pending approval (leave as before)
    product.status = "PENDING";

    await product.save();

    return res.json({
      success: true,
      message: "Product updated (pending approval)",
      product,
    });
  } catch (err) {
    console.error("Update product error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error updating product" });
  }
};

// ---------- DELETE PRODUCT ----------
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    if (
      product.seller.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Not allowed to delete" });
    }

    // delete images from cloud/local if present
    if (Array.isArray(product.images)) {
      for (const img of product.images) {
        try {
          if (img && typeof img === "object" && img.public_id) {
            await cloudinary.uploader.destroy(img.public_id);
          } else if (typeof img === "string") {
            const relPath = img.startsWith("/") ? img.slice(1) : img;
            const filePath = path.join(process.cwd(), relPath);
            if (fs.existsSync(filePath)) {
              try { fs.unlinkSync(filePath); } catch (e) { /* ignore */ }
            }
          }
        } catch (delErr) {
          console.error("Error deleting image during product deletion:", delErr);
        }
      }
    }

    await product.deleteOne();

    return res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    console.error("Delete product error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error deleting product" });
  }
};

// ---------- UPDATE PRODUCT IMAGES ----------
exports.updateProductImages = async (req, res) => {
  try {
    const productId = req.params.id;
    const userId = req.user && (req.user.id || req.user._id);

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Ownership check (seller) or admin
    if (
      product.seller &&
      product.seller.toString() !== String(userId) &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ success: false, message: "Not authorized to update product images" });
    }

    // Delete old images (cloudinary public_id or local path strings)
    if (Array.isArray(product.images) && product.images.length > 0) {
      for (const img of product.images) {
        try {
          if (img && typeof img === "object" && img.public_id) {
            // cloudinary deletion
            await cloudinary.uploader.destroy(img.public_id);
          } else if (typeof img === "string") {
            // local file deletion (assuming stored under /uploads/<filename>)
            const relPath = img.startsWith("/") ? img.slice(1) : img;
            const filePath = path.join(process.cwd(), relPath);
            if (fs.existsSync(filePath)) {
              try { fs.unlinkSync(filePath); } catch (e) { console.error("local file delete err", e); }
            }
          }
        } catch (delErr) {
          // log and continue — don't block whole operation on a delete failure
          console.error("Error deleting old image:", delErr);
        }
      }
    }

    // Validate new files
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: "Please upload at least one image" });
    }

    // Upload new images to Cloudinary
    const uploadedImages = [];
    for (const file of req.files) {
      const result = await uploadFileToCloudinary(file, "passiton/products");
      uploadedImages.push({
        url: result.secure_url || result.url,
        public_id: result.public_id,
      });
    }

    // Replace product.images and save
    product.images = uploadedImages;
    await product.save();

    return res.status(200).json({
      success: true,
      message: "Product images updated successfully",
      product,
    });
  } catch (error) {
    console.error("updateProductImages error:", error);
    return res.status(500).json({ success: false, message: "Server error while updating product images" });
  }
};

// ---------- BLACKLIST (ADMIN ONLY) ----------
exports.blacklistProduct = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Admin only action" });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isBlacklisted: true },
      { new: true }
    );

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    return res.json({
      success: true,
      message: "Product blacklisted",
      product,
    });
  } catch (err) {
    console.error("Blacklist product error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error" });
  }
};

// ---------- REMOVE BLACKLIST (ADMIN ONLY) ----------
exports.removeBlacklistProduct = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Admin only action" });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { isBlacklisted: false },
      { new: true }
    );

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    return res.json({
      success: true,
      message: "Product removed from blacklist",
      product,
    });
  } catch (err) {
    console.error("Remove blacklist product error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error" });
  }
};

console.log("productController exports:", Object.keys(module.exports || {}));


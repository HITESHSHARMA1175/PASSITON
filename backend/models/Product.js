// backend/models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    shortDescription: { type: String },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String },
    condition: { type: String, default: "Good" },
    location: { type: String },
    color: { type: String },

    // store only string paths: "/uploads/xyz.jpg"
    images: [{ type: String }],

    // for /product/:slug later
    slug: {
      type: String,
      unique: true,
      sparse: true, // very important – allows docs without slug
    },

    status: {
      type: String,
      enum: ["PENDING", "APPROVED", "REJECTED", "SOLD"],
      default: "PENDING",
    },

    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sellerPhone: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);

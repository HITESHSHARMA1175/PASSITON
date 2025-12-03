// src/pages/ProductDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const BACKEND_BASE = API_BASE.replace(/\/api$/, ""); // http://localhost:4000

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/get-product-by-slug/${slug}`);
        const data = await res.json();

        if (!data.success) {
          setError(data.message || "Failed to load product");
          setProduct(null);
          return;
        }

        setProduct(data.product);
      } catch (err) {
        console.error("Product detail fetch error:", err);
        setError("Server error fetching product");
      } finally {
        setLoading(false);
      }
    }

    if (slug) fetchProduct();
  }, [slug]);

  const handleWhatsApp = () => {
    if (!product) return;
    const phone = product.sellerPhone || product.seller?.phone;
    if (!phone) {
      alert("Seller phone not available");
      return;
    }

    const msg = encodeURIComponent(
      `Hi, is "${product.title}" still available?`
    );
    window.open(`https://wa.me/91${phone}?text=${msg}`, "_blank");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <p className="text-gray-600 text-lg">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-orange-50 px-4">
        <p className="text-red-500 mb-4">{error || "Product not found"}</p>
        <button
          onClick={() => navigate("/home")}
          className="px-4 py-2 rounded bg-orange-500 text-white hover:bg-orange-600"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // ---------- IMAGE URLs ----------
  const images = Array.isArray(product.images) ? product.images : [];
  const mainImageUrl =
    images.length > 0
      ? `${BACKEND_BASE}${images[0]}`
      : "https://via.placeholder.com/800x500?text=No+Image";

  const otherImages = images.slice(1);

  // ---------- SELLER DETAILS (AVOID RENDERING OBJECTS) ----------
  const seller = product.seller || {};
  const sellerName =
    seller.fullname ||
    [seller.firstname, seller.lastname].filter(Boolean).join(" ") ||
    "Unknown seller";

  return (
    <div className="min-h-screen bg-orange-50">
      {/* Top bar */}
      <div className="bg-green-200 px-4 sm:px-8 py-3 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-gray-700 hover:underline"
        >
          ← Back
        </button>
        <h1 className="font-semibold text-lg sm:text-xl">Product Details</h1>
        <div className="w-10" /> {/* spacer */}
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-8 grid gap-8 md:grid-cols-2">
        {/* LEFT: IMAGES */}
        <div>
          <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border bg-white">
            <img
              src={mainImageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>

          {otherImages.length > 0 && (
            <div className="mt-3 grid grid-cols-4 gap-2">
              {otherImages.map((imgPath, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {}}
                  className="border rounded-lg overflow-hidden bg-white"
                >
                  <img
                    src={`${BACKEND_BASE}${imgPath}`}
                    alt={`${product.title} ${idx + 2}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT: DETAILS */}
        <div className="bg-white rounded-xl shadow-sm border p-5 flex flex-col gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">
              {product.title}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Category: {product.category} • Condition:{" "}
              {product.condition || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-orange-500">
              ₹{Number(product.price).toLocaleString()}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Status: {product.status} • Location:{" "}
              {product.location || "Not specified"}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-1">
              Description
            </h3>
            <p className="text-sm text-gray-700 whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* SELLER INFO */}
          <div className="border-t pt-4 mt-2">
            <h3 className="font-semibold text-gray-800 mb-2">
              Seller Information
            </h3>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Name:</span> {sellerName}
            </p>
            {seller.email && (
              <p className="text-sm text-gray-700">
                <span className="font-medium">Email:</span> {seller.email}
              </p>
            )}
            {(product.sellerPhone || seller.phone) && (
              <p className="text-sm text-gray-700">
                <span className="font-medium">Phone:</span>{" "}
                {product.sellerPhone || seller.phone}
              </p>
            )}
          </div>

          {/* ACTIONS */}
          <div className="mt-3 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleWhatsApp}
              className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition"
            >
              Chat on WhatsApp
            </button>
            <button
              onClick={() => navigate("/home")}
              className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-100 transition"
            >
              Back to Marketplace
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

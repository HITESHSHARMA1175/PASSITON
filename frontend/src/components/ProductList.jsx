import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const BACKEND_BASE = API_BASE.replace(/\/api$/, ""); // http://localhost:4000

export default function ProductList({ currentPage, setCurrentPage }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const pageSize = 6; // products per page

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      const res = await axios.get(`${API_BASE}/get-products`);
      console.log("PRODUCTS API:", res.data);
      if (res.data.success) {
        setProducts(res.data.products);
      } else {
        console.error("Failed to load products:", res.data.message);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  }

  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageProducts = products.slice(startIndex, startIndex + pageSize);

  function handleWhatsApp(product) {
    const phone = product.sellerPhone || product.seller?.phone;
    if (!phone) {
      alert("Seller phone not available");
      return;
    }

    const msg = encodeURIComponent(`Hi, is "${product.title}" still available?`);
    window.open(`https://wa.me/91${phone}?text=${msg}`, "_blank");
  }

  if (loading) {
    return <div className="p-6 text-center">Loading products...</div>;
  }

  return (
    <div className="px-4 sm:px-8 pb-10">
      {products.length === 0 && (
        <p className="text-center text-gray-500">
          No products listed yet. Be the first to sell something!
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pageProducts.map((p) => {
          const imageUrl = p.images?.[0]
            ? `${BACKEND_BASE}${p.images[0]}`
            : "https://via.placeholder.com/400x250?text=No+Image";

          return (
            <div
              key={p._id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden flex flex-col"
            >
              {/* IMAGE */}
              <img
                src={imageUrl}
                alt={p.title}
                className="w-full h-48 object-cover"
              />

              {/* TEXT CONTENT */}
              <div className="p-4 flex-1 flex flex-col">
                <h2 className="font-semibold text-lg text-gray-800">
                  {p.title}
                </h2>

                <p className="text-sm text-gray-500 line-clamp-2">
                  {p.description}
                </p>

                <p className="mt-2 font-bold text-orange-500 text-lg">
                  ₹{p.price}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Category: {p.category} • Status: {p.status}
                </p>

                {/* WHATSAPP BUTTON */}
                <button
                  onClick={() => handleWhatsApp(p)}
                  className="mt-3 bg-green-500 text-white text-sm py-2 rounded-lg hover:bg-green-600 transition"
                >
                  Chat on WhatsApp
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* PAGINATION */}
      {products.length > pageSize && (
        <div className="mt-6 flex justify-center items-center gap-4">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className={`px-3 py-1 rounded border ${
              currentPage === 1
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-400 hover:bg-gray-100"
            }`}
          >
            Prev
          </button>

          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((p) => Math.min(totalPages, p + 1))
            }
            className={`px-3 py-1 rounded border ${
              currentPage === totalPages
                ? "text-gray-400 border-gray-200 cursor-not-allowed"
                : "text-gray-700 border-gray-400 hover:bg-gray-100"
            }`}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

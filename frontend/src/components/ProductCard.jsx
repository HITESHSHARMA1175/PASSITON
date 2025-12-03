// src/components/ProductCard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const BACKEND_BASE = API_BASE.replace(/\/api$/, "");

function ProductCard({
  name = "Product Title",
  slug = "product-title-abc12",
  price = 1000,
  color = "no color",
  // here you can get either an array of image paths or an object with url
  image,
}) {
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  // 🔹 handle different image formats
  let imageUrl;

  if (Array.isArray(image) && image.length > 0) {
    // from DB: ["/uploads/xyz.png", ...]
    imageUrl = `${BACKEND_BASE}${image[0]}`;
  } else if (image && typeof image === "string") {
    imageUrl =
      image.startsWith("http") || image.startsWith("/")
        ? image.startsWith("http")
          ? image
          : `${BACKEND_BASE}${image}`
        : `${BACKEND_BASE}/${image}`;
  } else if (image && image.url) {
    imageUrl = image.url;
  } else {
    imageUrl =
      "https://via.placeholder.com/600x400.png?text=No+Image+Available";
  }

  const handleOpenDetails = () => {
    if (!slug) return;
    navigate(`/product/${slug}`);
  };

  return (
    <div
      className="relative border w-full overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-md cursor-pointer bg-white"
      onMouseEnter={() => !isMobile && setIsDetailsVisible(true)}
      onMouseLeave={() => !isMobile && setIsDetailsVisible(false)}
      onClick={handleOpenDetails} // 🔹 whole card navigates
    >
      <div className="aspect-square w-full">
        <img src={imageUrl} alt={name} className="object-cover w-full h-full" />
      </div>

      {isMobile && (
        <div className="absolute top-2 right-2 bg-white bg-opacity-70 rounded-full p-1 text-xs">
          {isDetailsVisible ? "Close" : "Tap for details"}
        </div>
      )}

      <div
        className={`px-3 grid gap-1 py-2 absolute bg-white w-full bottom-0 transform transition-all ease-in-out duration-300 rounded-t-xl
        ${
          isMobile
            ? isDetailsVisible
              ? "translate-y-0"
              : "translate-y-[calc(100%-4rem)]"
            : isDetailsVisible
            ? "translate-y-0"
            : "translate-y-[3rem]"
        }`}
      >
        <h2 className="capitalize ml-1 font-semibold text-sm sm:text-base truncate">
          {name}
        </h2>

        <div className="flex justify-between items-center ml-1">
          <span className="mb-2 text-sm sm:text-base font-bold">
            ₹ {Number(price).toLocaleString()}
          </span>
          <span className="text-xs sm:text-sm text-gray-500 mb-2 mr-2 truncate max-w-[45%]">
            Color: {color}
          </span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation(); // avoid double navigation flicker
            handleOpenDetails();
          }}
          className="mb-2 bg-black text-white text-sm py-2 rounded-lg hover:bg-gray-900 transition"
        >
          View Product
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

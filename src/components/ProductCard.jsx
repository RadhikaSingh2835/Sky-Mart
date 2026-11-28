
import React from "react";

function ProductCard({ product }) {
  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100 group">

      {/* Product Image */}
      <div className="relative bg-gray-50 p-5">

        {/* Discount Badge */}
        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          {Math.round(product.discountPercentage)}% OFF
        </span>

        {/* Product Image */}
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-52 object-contain group-hover:scale-105 transition duration-300"
        />

        {/* Wishlist Icon */}
        <button className="absolute top-4 right-4 bg-white w-9 h-9 rounded-full shadow flex items-center justify-center text-gray-500 hover:text-red-500">
          ♥
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Brand */}
        <p className="text-xs font-semibold text-sky-500 uppercase tracking-wider">
          {product.brand}
        </p>

        {/* Title */}
        <h2 className="text-lg font-bold text-gray-800 mt-1 truncate">
          {product.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-500">★</span>
          <span className="text-sm font-semibold text-gray-700">
            {product.rating}
          </span>
          <span className="text-xs text-gray-400">
            ({product.reviews.length} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-2xl font-bold text-gray-900">
            ${discountedPrice.toFixed(2)}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ${product.price}
          </span>
        </div>

        {/* Stock Status */}
        <p className="text-xs text-green-600 font-semibold mt-3">
          ● {product.availabilityStatus}
        </p>

        {/* Add to Cart */}
        <button
          className="w-full mt-4 bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-xl font-semibold transition duration-200"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;

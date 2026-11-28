
import React from "react";

function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100 animate-pulse">

      {/* Image Skeleton */}
      <div className="bg-gray-100 p-5 relative">
        <div className="w-full h-52 bg-gray-200 rounded-xl"></div>
      </div>

      {/* Product Details Skeleton */}
      <div className="p-5 space-y-4">

        {/* Brand */}
        <div className="h-3 w-16 bg-gray-200 rounded"></div>

        {/* Product Title */}
        <div className="h-5 w-4/5 bg-gray-200 rounded"></div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-gray-200 rounded"></div>
          <div className="h-3 w-10 bg-gray-200 rounded"></div>
          <div className="h-3 w-16 bg-gray-200 rounded"></div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 pt-2">
          <div className="h-7 w-20 bg-gray-200 rounded"></div>
          <div className="h-4 w-14 bg-gray-200 rounded"></div>
        </div>

        {/* Stock Status */}
        <div className="h-3 w-24 bg-gray-200 rounded"></div>

        {/* Add to Cart Button */}
        <div className="h-12 w-full bg-gray-200 rounded-xl"></div>

      </div>
    </div>
  );
}

export default ProductCardSkeleton;

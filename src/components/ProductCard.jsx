import React from "react";
import { FaShoppingCart, FaStar } from "react-icons/fa";
import { formatPrice } from "../services/api";

export default function ProductCard({ product, onAddToCart }) {
  return (
    <>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative h-64 overflow-hidden bg-gray-100 p-4">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain hover:scale-110 transition-transform duration-300"
          />
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full capitalize">
            {product.category}
          </span>
          <div className="absolute top-3 right-3 bg-yellow-400 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center space-x-1">
            <FaStar />
            <span>{product.rating?.rate || 0}</span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 h-14">
            {product.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-blue-600">
                {formatPrice(product.price)}
              </span>
              <p className="text-xs text-gray-500">
                {product.rating?.count || 0} sold
              </p>
            </div>
            <button
              onClick={() => onAddToCart(product)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition flex items-center space-x-2 font-semibold"
            >
              <FaShoppingCart />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

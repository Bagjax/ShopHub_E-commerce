import React from "react";
import { FaShoppingCart, FaStore } from "react-icons/fa";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

export default function Header({ cartCount, onCartClick }) {
  const currentYear = new Date().getFullYear();
  return (
    <>
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <FaStore className="text-3xl" />
              <h1 className="text-2xl font-bold">ShopHub</h1>
            </div>

            <button
              onClick={onCartClick}
              className="relative bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-gray-100 transition flex items-center space-x-2"
            >
              <FaShoppingCart className="text-xl" />
              <span className="font-semibold">Cart</span>

              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

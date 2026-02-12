import React from "react";
import {
  FaTimes,
  FaTrash,
  FaMinus,
  FaPlus,
  FaShoppingCart,
} from "react-icons/fa";
import { formatPrice } from "../services/api";

export default function Card({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
}) {
  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">
            Shopping Cart ({cartItems.length})
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition"
          >
            <FaTimes className="text-2xl" />
          </button>
        </div>

        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="text-center text-gray-500 mt-20">
                <FaShoppingCart className="text-6xl mx-auto mb-4 text-gray-300" />
                <p className="text-lg font-semibold">Your cart is empty</p>
                <p className="text-sm mt-2">
                  Add some products to get started!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-gray-50 rounded-lg p-4 flex gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-contain rounded-lg bg-white p-2"
                    />

                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 text-sm mb-1 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-blue-600 font-bold text-sm mb-2">
                        {formatPrice(item.price)}
                      </p>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity - 1)
                          }
                          className="bg-gray-300 hover:bg-gray-400 text-gray-800 w-7 h-7 rounded flex items-center justify-center transition"
                        >
                          <FaMinus className="text-xs" />
                        </button>

                        <span className="font-semibold text-gray-800 w-8 text-center">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity + 1)
                          }
                          className="bg-gray-300 hover:bg-gray-400 text-gray-800 w-7 h-7 rounded flex items-center justify-center transition"
                        >
                          <FaPlus className="text-xs" />
                        </button>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="ml-auto text-red-500 hover:text-red-700 transition"
                        >
                          <FaTrash />
                        </button>
                      </div>

                      <p className="text-xs text-gray-500 mt-2">
                        Subtotal: {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-4 bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-600 font-semibold">Total:</span>
                <span className="text-2xl font-bold text-blue-600">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition">
                Checkout Now
              </button>

              <p className="text-xs text-gray-500 text-center mt-2">
                Shipping and taxes calculated at checkout
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
import { getAllProducts } from "./services/api";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        setError("Failed to load products. Please try again later.");
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item,
        ),
      );
    }
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const totalCartItems = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  return (
    <>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header cartCount={totalCartItems} onCartClick={toggleCart} />

        <main className="flex-1">
          <section
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20"
            id="home"
          >
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-5xl font-bold mb-4 animate-fade-in">
                Welcome to ShopHub
              </h1>
              <p className="text-xl mb-8">
                Discover amazing products at great prices from around the world
              </p>
              <a
                href="#products"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block shadow-lg"
              >
                Shop Now →
              </a>
            </div>
          </section>

          <ProductList
            products={products}
            onAddToCart={handleAddToCart}
            loading={loading}
            error={error}
          />

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-6">
                  <div className="text-4xl mb-4">🚚</div>
                  <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
                  <p className="text-gray-600">On orders over $50</p>
                </div>
                <div className="p-6">
                  <div className="text-4xl mb-4">💳</div>
                  <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
                  <p className="text-gray-600">100% secure transactions</p>
                </div>
                <div className="p-6">
                  <div className="text-4xl mb-4">🎁</div>
                  <h3 className="text-xl font-bold mb-2">Best Quality</h3>
                  <p className="text-gray-600">Premium products guaranteed</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        <Cart
          isOpen={isCartOpen}
          onClose={toggleCart}
          cartItems={cartItems}
          onRemoveItem={handleRemoveFromCart}
          onUpdateQuantity={handleUpdateQuantity}
        />
      </div>
    </>
  );
}

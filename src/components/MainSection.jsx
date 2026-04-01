import React, { useState } from "react";
import { toast } from "react-toastify";
import ProductCard from "./ProductCard";
import Cart from "./Cart";
import products from "../data/products.json";

const MainSection = ({ cartItems, setCartItems }) => {
  const [activeTab, setActiveTab] = useState("products");

  const handleAddToCart = (product) => {
    const alreadyInCart = cartItems.find((item) => item.id === product.id);
    if (alreadyInCart) {
      toast.info(`${product.name} is already in your cart!`, {
        position: "top-right",
        autoClose: 2000,
      });
      return;
    }
    setCartItems((prev) => [...prev, product]);
    toast.success(`${product.name} added to cart!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    setCartItems([]);
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="brand text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Premium Digital Tools
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
            Choose from our curated collection of premium digital products designed
            to boost your productivity and creativity.
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center items-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
              activeTab === "products"
                ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab("cart")}
            className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
              activeTab === "cart"
                ? "bg-purple-600 text-white shadow-md shadow-purple-200"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Cart ({cartItems.length})
          </button>
        </div>

        {/* Products Grid */}
        {activeTab === "products" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}

        {/* Cart View */}
        {activeTab === "cart" && (
          <Cart
            cartItems={cartItems}
            onRemove={handleRemove}
            onCheckout={handleCheckout}
          />
        )}
      </div>
    </section>
  );
};

export default MainSection;

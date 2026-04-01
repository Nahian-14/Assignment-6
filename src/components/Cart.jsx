import React from "react";
import { toast } from "react-toastify";

const Cart = ({ cartItems, onRemove, onCheckout }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  const handleRemove = (item) => {
    onRemove(item.id);
    toast.error(`${item.name} removed from cart`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    onCheckout();
    toast.success("Order placed! Cart cleared successfully.", {
      position: "top-right",
      autoClose: 3000,
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto mt-8">
        <div className="border border-teal-300 rounded-2xl p-16 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h3 className="brand text-xl font-bold text-gray-700 mb-2">Your cart is empty</h3>
          <p className="text-gray-400 text-sm">Add some products to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <div className="border border-teal-300 rounded-2xl p-6">
        <h3 className="brand text-lg font-bold text-gray-800 mb-4">Your Cart</h3>

        {/* Cart Items */}
        <div className="flex flex-col gap-3 mb-6">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <img src={item.icon} alt={item.name} className="w-9 h-9 object-contain" />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{item.name}</p>
                  <p className="text-gray-400 text-xs">${item.price}</p>
                </div>
              </div>
              <button
                onClick={() => handleRemove(item)}
                className="text-red-500 hover:text-red-700 text-sm font-semibold transition-colors"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="flex items-center justify-between border-t border-gray-200 pt-4 mb-4">
          <span className="text-gray-500 text-sm">Total:</span>
          <span className="brand text-2xl font-bold text-gray-900">${total}</span>
        </div>

        {/* Checkout Button */}
        <button
          onClick={handleCheckout}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-200"
        >
          Proceed To Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;

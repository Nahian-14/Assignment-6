import React, { useState } from "react";

const tagStyles = {
  popular: "bg-purple-100 text-purple-600",
  new: "bg-green-100 text-green-600",
  "best-seller": "bg-yellow-100 text-yellow-700",
};

const periodLabel = {
  monthly: "/Mo",
  "one-time": "/One-Time",
  yearly: "/Yr",
};

const ProductCard = ({ product, onAddToCart }) => {
  const [added, setAdded] = useState(false);

  const handleBuyNow = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-lg hover:border-purple-200 transition-all duration-300 relative">
      {/* Tag */}
      <div className="absolute top-4 right-4">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
            tagStyles[product.tagType] || "bg-gray-100 text-gray-600"
          }`}
        >
          {product.tag}
        </span>
      </div>

      {/* Icon */}
      <div>
        <img src={product.icon} alt={product.name} className="w-10 h-10 object-contain" />
      </div>

      {/* Name & Description */}
      <div>
        <h3 className="brand text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{product.description}</p>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-1">
        <span className="brand text-2xl font-bold text-gray-900">${product.price}</span>
        <span className="text-gray-400 text-sm">{periodLabel[product.period] || product.period}</span>
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-2">
        {product.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
            <svg className="w-4 h-4 text-teal-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {/* Buy Now Button */}
      <button
        onClick={handleBuyNow}
        className={`mt-auto w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
          added
            ? "bg-teal-500 text-white"
            : "bg-purple-600 hover:bg-purple-700 text-white"
        }`}
      >
        {added ? "✓ Added to Cart" : "Buy Now"}
      </button>
    </div>
  );
};

export default ProductCard;

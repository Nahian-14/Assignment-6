import React from "react";

const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="brand text-2xl font-bold text-purple-600">
              DigiTools
            </span>
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {["Products", "Features", "Pricing", "Testimonials", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <div className="relative cursor-pointer">
              <img src="/shopping-cart.png" alt="cart" className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </div>

            {/* Login */}
            <button className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">
              Login
            </button>

            {/* Get Started */}
            <button className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors duration-200">
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Teal bottom border accent */}
      <div className="h-0.5 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-300"></div>
    </nav>
  );
};

export default Navbar;

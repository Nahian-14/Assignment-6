import React from "react";

const Banner = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 text-purple-600 text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              New: AI-Powered Tools Available
            </div>

            {/* Heading */}
            <h1 className="brand text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Supercharge Your<br />Digital Workflow
            </h1>

            {/* Description */}
            <p className="text-gray-500 text-base leading-relaxed mb-2">
              Access premium AI tools, design assets, templates, and productivity
              software—all in one place. Start creating faster today.
            </p>
            <p className="text-gray-500 text-sm mb-8">Explore Products</p>

            {/* Buttons */}
            <div className="flex items-center gap-4 flex-wrap">
              <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-7 py-3 rounded-full transition-all duration-200 shadow-lg shadow-purple-200">
                Explore Products
              </button>
              <button className="flex items-center gap-2 border border-gray-300 hover:border-purple-400 text-gray-700 hover:text-purple-600 font-medium px-6 py-3 rounded-full transition-all duration-200">
                <img src="/Play.png" alt="play" className="w-4 h-4" />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center md:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-teal-100 rounded-3xl blur-2xl opacity-60 scale-105"></div>
              <img
                src="/banner.png"
                alt="Digital Workflow"
                className="relative w-full max-w-md rounded-3xl object-cover shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;

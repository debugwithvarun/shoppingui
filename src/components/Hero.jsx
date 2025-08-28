import React from "react";

const Hero = () => {
  return (
    <div className="w-full flex items-center justify-center p-4 flex-col gap-[10px] bg-gradient-to-br from-orange-50 via-yellow-25 to-blue-50 relative">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-orange-200 rounded-full opacity-15 animate-pulse"></div>
        <div className="absolute top-20 right-20 w-24 h-24 bg-blue-200 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-28 h-28 bg-yellow-200 rounded-full opacity-18 animate-pulse"></div>
        <div className="absolute bottom-10 right-1/3 w-20 h-20 bg-orange-300 rounded-full opacity-25"></div>
      </div>

      <div className="relative w-full h-[400px] rounded-3xl bg-gradient-to-r from-orange-100 via-yellow-100 to-blue-100 shadow-2xl border-4 border-orange-200 ">
        <div className="relative w-full h-full flex max-md:flex-col justify-start md:pl-20 items-center">
          {/* Shoe Image with Enhanced Styling */}
          <div className="md:absolute md:right-30 md:top-0 relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-300 to-yellow-300 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <img 
                src="/shoebanner.png" 
                className="md:h-120 h-60 relative z-10 drop-shadow-2xl transform hover:scale-105 transition-transform duration-300" 
                alt="Featured Shoe" 
              />
            </div>
          </div>
          
          {/* Text Content */}
          <div className="flex flex-col justify-center gap-10 md:items-start max-md:items-center z-10">
            <h1 className="md:text-7xl text-4xl uppercase font-bold md:w-[600px] w-full max-md:text-center bg-gradient-to-r from-orange-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent drop-shadow-lg">
              Upto 70% Off on Shoes.
            </h1>
            <button className="bg-gradient-to-r from-orange-500 via-yellow-500 to-blue-500 text-white py-4 px-8 rounded-2xl font-semibold text-lg hover:from-orange-600 hover:via-yellow-600 hover:to-blue-600 focus:ring-4 focus:ring-orange-300 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl border-2 border-white">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="w-full flex justify-center items-center">
        <div className="flex gap-3">
          {[...Array(5)].map((_, index) => (
            <div
              key={index}
              className={`h-5 w-5 rounded-full transition-all duration-300 cursor-pointer hover:scale-110 ${
                index === 0 
                  ? "bg-gradient-to-r from-orange-400 to-yellow-400 shadow-lg" 
                  : "bg-gradient-to-r from-gray-300 to-gray-400 hover:from-orange-300 hover:to-yellow-300"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
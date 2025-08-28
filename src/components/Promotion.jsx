const Promotion = () => {
  return (
    <div className="w-full flex justify-center items-centerrelative bg-gradient-to-br from-orange-50 via-yellow-50 to-blue-50 py-8">
      {/* Background Decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-orange-200 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-10 right-1/3 w-24 h-24 bg-blue-200 rounded-full opacity-15 animate-bounce"></div>
        <div className="absolute bottom-0 left-1/3 w-28 h-28 bg-yellow-200 rounded-full opacity-12 animate-pulse"></div>
      </div>

      <div className="relative w-[90%]  border-4 border-gradient-to-r from-orange-400 via-yellow-400 to-blue-400 rounded-3xl overflow-hidden shadow-2xl">
        <img
          src="/promotion.jpg"
          alt="Promotion"
          className="w-full h-[500px]  transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/25 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <p className="text-white text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-orange-500 via-yellow-500 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
            Don't Miss Our Latest Deals!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Promotion;
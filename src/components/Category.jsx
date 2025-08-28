import React from 'react';

const Category = () => {
  const imageLinks = [
    "https://ecommercephotographyindia.com/info/wp-content/uploads/2021/05/ecommerce-product-photoshoot-500x440.jpg",
    "https://mobirise.com/extensions/commercem4/shoes/assets/images/gallery07-1-1200x800.jpg",
    "https://images.squarespace-cdn.com/content/v1/5e10f555f51cd16ca72b83f8/1586689385550-6LWCNLJFBD1HVQMW191T/sports-shoe-product-photography.jpg",
    "https://i.pinimg.com/originals/d4/53/d3/d453d3651f7522207fdf96d2943981b4.png",
    "https://eyemediastudios.co.uk/nitropack_static/nhFerkWFSeHCsHIaZfDoIqOXDMWAkUYf/assets/images/optimized/rev-32ea08a/eyemediastudios.co.uk/wp-content/uploads/2024/07/footwear-photography-038-1024x684.jpg",
    "https://www.gorideshoes.com/cdn/shop/files/best-sports-shoes-for-women.jpg?v=1730108410&width=1946"
  ];

  const categories = [
    'Retail', 'Hotel', 'Bakery', 'My Family Festival', 'Temple Festival',
    'Borker', 'Agent', 'Retail Low Comm', 'Hotel Low Comm', 'Bakery Low Comm',
    'Family Fest 2%', 'Marriage Event 2%', 'Temple Fest 1%'
  ];

  return (
    <div className="w-full py-8 bg-gradient-to-br from-orange-50 via-yellow-25 to-blue-50 relative">
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-24 h-24 bg-orange-200 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute bottom-16 right-20 w-20 h-20 bg-blue-200 rounded-full opacity-15 animate-bounce"></div>
      </div>
      
      <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-orange-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent">
        Category
      </h2>

      {/* Desktop Grid */}
      <div className="hidden md:flex flex-wrap justify-center gap-8 w-[90%] mx-auto">
        {categories.map((cat, idx) => (
          <div key={idx} className="flex flex-col items-center cursor-pointer group">
            <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-orange-200 group-hover:border-blue-300 transition-colors duration-300 relative">
              <img
                src={imageLinks[idx % imageLinks.length]}
                alt={cat}
                className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
            </div>
            <h5 className="mt-2 text-center font-semibold text-gray-800 group-hover:text-orange-600 transition-colors duration-300">
              {cat}
            </h5>
          </div>
        ))}
      </div>

      {/* Mobile Grid */}
      <div className="flex md:hidden flex-wrap justify-center gap-6 w-[90%] mx-auto">
        {categories.slice(0, 8).map((cat, idx) => (
          <div key={idx} className="flex flex-col items-center cursor-pointer group">
            <div className="h-20 w-20 rounded-full overflow-hidden border-4 border-orange-200 group-hover:border-blue-300 transition-colors duration-300 relative">
              <img
                src={imageLinks[idx % imageLinks.length]}
                alt={cat}
                className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
            </div>
            <h5 className="mt-1 text-center text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
              {cat}
            </h5>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
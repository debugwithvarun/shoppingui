import React from 'react'

const HomeProduct = () => {
  const imageLinks = [
    "https://ecommercephotographyindia.com/info/wp-content/uploads/2021/05/ecommerce-product-photoshoot-500x440.jpg",
    "https://mobirise.com/extensions/commercem4/shoes/assets/images/gallery07-1-1200x800.jpg",
    "https://images.squarespace-cdn.com/content/v1/5e10f555f51cd16ca72b83f8/1586689385550-6LWCNLJFBD1HVQMW191T/sports-shoe-product-photography.jpg",
    "https://i.pinimg.com/originals/d4/53/d3/d453d3651f7522207fdf96d2943981b4.png",
    "https://eyemediastudios.co.uk/nitropack_static/nhFerkWFSeHCsHIaZfDoIqOXDMWAkUYf/assets/images/optimized/rev-32ea08a/eyemediastudios.co.uk/wp-content/uploads/2024/07/footwear-photography-038-1024x684.jpg",
    "https://www.gorideshoes.com/cdn/shop/files/best-sports-shoes-for-women.jpg?v=1730108410&width=1946"
  ];
  
  const productNames = [
    "Sport Runners Pro",
    "Classic Comfort",
    "Athletic Elite",
    "Urban Walker",
    "Performance Max",
    "Casual Style",
    "Running Beast",
    "Street Fashion"
  ];

  const prices = [
    "$129.99",
    "$89.99",
    "$159.99",
    "$99.99",
    "$179.99",
    "$79.99",
    "$139.99",
    "$119.99"
  ];

  return (
    <div className='w-full flex justify-center items-center py-8 bg-gradient-to-br from-orange-50 via-yellow-25 to-blue-50 relative'>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-16 w-24 h-24 bg-orange-200 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-20 h-20 bg-blue-200 rounded-full opacity-15 animate-bounce"></div>
        <div className="absolute bottom-32 left-1/3 w-28 h-28 bg-yellow-200 rounded-full opacity-12 animate-pulse"></div>
        <div className="absolute bottom-16 right-1/4 w-16 h-16 bg-orange-300 rounded-full opacity-18"></div>
      </div>

      <div className='relative w-[90%] flex flex-wrap justify-center items-center gap-[30px]'>
        {[...Array(8)].map((_, index) => (
          <div 
            key={index}
            className='h-72 w-64 m-2 bg-white rounded-2xl shadow-lg border-2 border-orange-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-300 group overflow-hidden'
          >
            {/* Image Container */}
            <div className='h-[70%] flex justify-center items-center p-4 bg-gradient-to-br from-orange-50 to-yellow-50 group-hover:from-blue-50 group-hover:to-orange-50 transition-all duration-300 relative overflow-hidden'>
              {/* Decorative background circle */}
              <div className="absolute inset-0 flex justify-center items-center">
                <div className="w-40 h-40 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-full opacity-30 group-hover:from-blue-200 group-hover:to-orange-200 transition-all duration-300"></div>
              </div>
              <img 
                src={imageLinks[index % imageLinks.length]} 
                alt={`Shoe ${index + 1}`} 
                className='h-full w-full object-cover rounded-lg relative z-10 group-hover:scale-105 transition-transform duration-300 shadow-md' 
              />
              
              {/* Hover overlay */}
              <div className="absolute inset-4 bg-gradient-to-t from-black/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            {/* Product Info */}
            <div className='h-[30%] cursor-pointer flex flex-col justify-center items-center p-4 bg-gradient-to-r from-white to-orange-25 group-hover:from-orange-50 group-hover:to-blue-50 transition-all duration-300'>
              <h3 className='text-center font-bold text-lg mb-1 bg-gradient-to-r from-orange-600 via-blue-600 to-yellow-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-orange-600 transition-all duration-300'>
                {productNames[index]}
              </h3>
              <p className='text-center text-gray-600 font-semibold group-hover:text-orange-600 transition-colors duration-300'>
                {prices[index]}
              </p>
              
              {/* Rating Stars */}
              <div className="flex justify-center mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {[...Array(5)].map((_, starIndex) => (
                  <span key={starIndex} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
            </div>

            {/* Add to Cart Button (appears on hover) */}
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <button className="w-full bg-gradient-to-r from-orange-500 via-yellow-500 to-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:from-orange-600 hover:via-yellow-600 hover:to-blue-600 transition-all duration-200 shadow-lg">
                Add to Cart
              </button>
            </div>

            {/* Sale Badge */}
            {index % 3 === 0 && (
              <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                SALE
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default HomeProduct
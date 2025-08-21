// src/components/FeaturedProducts.jsx
import React from 'react';
import { FiStar, FiHeart } from 'react-icons/fi';

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: 'Modern Sofa',
      description: 'Elegant sofa with premium fabric',
      price: '$899.99',
      originalPrice: '$1,199.99',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'Wooden Dining Table',
      description: 'Solid oak table with natural finish',
      price: '$649.99',
      originalPrice: '$799.99',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Ergonomic Office Chair',
      description: 'Comfortable chair with lumbar support',
      price: '$299.99',
      originalPrice: '$399.99',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 4,
      name: 'Minimalist Bed Frame',
      description: 'Queen size bed with storage',
      price: '$1,199.99',
      originalPrice: '$1,499.99',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];

  // Helper function to calculate discount percentage
  const calculateDiscount = (price, originalPrice) => {
    const priceNum = parseInt(price.replace(/[^0-9]/g, ''));
    const originalPriceNum = parseInt(originalPrice.replace(/[^0-9]/g, ''));
    const discount = Math.round(((originalPriceNum - priceNum) / originalPriceNum) * 100);
    return discount;
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
          <button className="text-amber-700 font-medium">View All</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const discount = calculateDiscount(product.price, product.originalPrice);
            
            return (
              <div key={product.id} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                  />
                  <button className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-amber-50">
                    <FiHeart className="h-5 w-5 text-amber-600" />
                  </button>
                  {discount > 0 && (
                    <div className="absolute top-4 left-4 bg-amber-600 text-white px-2 py-1 text-sm rounded">
                      {discount}% OFF
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <FiStar 
                          key={i} 
                          fill={i < Math.floor(product.rating) ? "currentColor" : "none"} 
                          size={16} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 ml-1">({product.rating})</span>
                  </div>
                  
                  <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="font-bold text-gray-900">{product.price}</span>
                      <span className="text-gray-500 line-through text-sm ml-2">{product.originalPrice}</span>
                    </div>
                    
                    <button className="bg-amber-700 text-white p-2 rounded-full hover:bg-amber-800 transition">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
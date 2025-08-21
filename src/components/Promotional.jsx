// src/components/Promotional.jsx
import React from 'react';

const Promotional = () => {
  return (
    <div className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Summer Sale</h2>
            <p className="text-xl mb-6 opacity-80">Up to 50% off on selected items</p>
            <div className="flex space-x-4 mb-6">
              <div className="bg-amber-600 text-white px-4 py-2 rounded">
                <span className="text-2xl font-bold">02</span>
                <span className="block text-sm">Days</span>
              </div>
              <div className="bg-amber-600 text-white px-4 py-2 rounded">
                <span className="text-2xl font-bold">18</span>
                <span className="block text-sm">Hours</span>
              </div>
              <div className="bg-amber-600 text-white px-4 py-2 rounded">
                <span className="text-2xl font-bold">45</span>
                <span className="block text-sm">Minutes</span>
              </div>
              <div className="bg-amber-600 text-white px-4 py-2 rounded">
                <span className="text-2xl font-bold">30</span>
                <span className="block text-sm">Seconds</span>
              </div>
            </div>
            <button className="bg-white text-gray-900 px-8 py-3 rounded font-medium hover:bg-gray-100 transition">
              Shop Sale
            </button>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
              alt="Promotional furniture" 
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promotional;
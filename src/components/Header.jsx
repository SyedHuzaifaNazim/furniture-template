// src/components/Header.jsx
import React, { useState } from 'react';
import { FiSearch, FiUser, FiHeart, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const categories = [
    'Living Room', 'Bedroom', 'Dining', 'Office', 'Outdoor', 'Decor', 'Lighting', 'Storage'
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-gray-800 text-white py-2 px-4 text-sm">
        <div className="container mx-auto flex justify-between items-center">
          <span>Free shipping on orders over $499</span>
          <div className="flex space-x-4">
            <span>Store Locator</span>
            <span>Track Order</span>
            <span>Contact Us</span>
          </div>
        </div>
      </div>
      
      {/* Main Header */}
      <div className="container mx-auto py-4 px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-3xl font-bold text-amber-700">FURNITURE</div>
            <span className="ml-1 text-xl font-light">Haven</span>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {categories.map((category, index) => (
              <a key={index} href="#" className="font-medium text-gray-700 hover:text-amber-700 transition">
                {category}
              </a>
            ))}
          </nav>
          
          {/* User Actions */}
          <div className="flex items-center space-x-5">
            <button className="hidden md:block">
              <FiSearch size={20} className="text-gray-600 hover:text-amber-700" />
            </button>
            <button className="hidden md:block">
              <FiUser size={20} className="text-gray-600 hover:text-amber-700" />
            </button>
            <button>
              <FiHeart size={20} className="text-gray-600 hover:text-amber-700" />
            </button>
            <button className="relative">
              <FiShoppingCart size={20} className="text-gray-600 hover:text-amber-700" />
              <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
        
        {/* Search Bar for Mobile */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for furniture..."
              className="w-full py-2 px-4 pr-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button className="absolute right-0 top-0 h-full px-4 text-gray-600">
              <FiSearch size={20} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto py-4 px-4">
            <ul className="space-y-3">
              {categories.map((category, index) => (
                <li key={index} className="py-2 border-b border-gray-100">
                  <a href="#" className="block">{category}</a>
                </li>
              ))}
              <li className="py-2 border-b border-gray-100">
                <a href="#" className="flex items-center">
                  <FiUser className="mr-2" /> Account
                </a>
              </li>
              <li className="py-2">
                <a href="#" className="flex items-center">
                  <FiHeart className="mr-2" /> Wishlist
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
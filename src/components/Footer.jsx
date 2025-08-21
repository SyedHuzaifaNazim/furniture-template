// src/components/Footer.jsx
import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="text-2xl font-bold text-amber-700 mb-4">FURNITURE Haven</div>
            <p className="text-gray-400 mb-4">
              We provide high-quality furniture that combines style, comfort, and functionality for modern living spaces.
            </p>
            <div className="flex space-x-4">
              <FiFacebook size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <FiTwitter size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <FiInstagram size={20} className="text-gray-400 hover:text-white cursor-pointer" />
              <FiYoutube size={20} className="text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              {['Living Room', 'Bedroom', 'Dining', 'Office', 'Outdoor', 'New Arrivals', 'Sale'].map((item, i) => (
                <li key={i} className="text-gray-400 hover:text-white cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2">
              {['Contact Us', 'FAQ', 'Shipping & Returns', 'Track Order', 'Warranty', 'Assembly Guides'].map((item, i) => (
                <li key={i} className="text-gray-400 hover:text-white cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center">
                <FiMapPin className="mr-3" />
                <span>123 Furniture Ave, Design District, DD 12345</span>
              </li>
              <li className="flex items-center">
                <FiPhone className="mr-3" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <FiMail className="mr-3" />
                <span>info@furniturehaven.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400 text-sm">
          <p>© 2023 Furniture Haven. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
'use client'
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

import WhiteButton from '../ui/WhiteButton';

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="absolute z-12 w-full shadow-sm tracking-wider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <img src="/images/whitelogo.png" alt="Metro Connect logo" className="h-8 object-contain" />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-white text-sm hover:text-gray-300 transition-colors">Home</Link>
            <Link href="#" className="text-white text-sm hover:text-gray-300 transition-colors">Features</Link>
            <Link href="#" className="text-white text-sm hover:text-gray-300 transition-colors">Announcements</Link>
            <Link href="#" className="text-white text-sm hover:text-gray-300 transition-colors">Services</Link>
            <Link href="#" className="text-white text-sm hover:text-gray-300 transition-colors">FAQ</Link>
            <Link href="#" className="text-white text-sm hover:text-gray-300 transition-colors">Contact</Link>
          </div>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/auth/login" className="text-sm text-white hover:text-gray-300 transition-colors">Log in</Link>
            <Link href="/auth/register"><WhiteButton title="Get Started" /></Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-white/10 rounded transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black">
          <div className="px-4 py-4 space-y-3">
            <a href="#" className="block text-white text-sm py-2 hover:text-gray-300 transition-colors">Home</a>
            <a href="#" className="block text-white text-sm py-2 hover:text-gray-300 transition-colors">Features</a>
            <a href="#" className="block text-white text-sm py-2 hover:text-gray-300 transition-colors">Announcements</a>
            <a href="#" className="block text-white text-sm py-2 hover:text-gray-300 transition-colors">Services</a>
            <a href="#" className="block text-white text-sm py-2 hover:text-gray-300 transition-colors">FAQ</a>
            <a href="#" className="block text-white text-sm py-2 hover:text-gray-300 transition-colors">Contact</a>
            <div className="pt-3 space-y-3 border-t border-white/10">
              <a href="#" className="block text-white text-sm py-2 hover:text-gray-300 transition-colors">Sign in</a>
              <WhiteButton title="Get Started" />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname(); 

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  
  const getLinkClassName = (href: string) => {
    const isActive = pathname === href;
    return `transition-colors duration-300 font-medium text-lg md:text-xl ${
      isActive ? 'text-[#FF7F11]' : 'text-white hover:text-[#FF7F11]'
    }`;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#280905] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/home" className="flex items-center space-x-2 group">
            <div className="flex items-center">
              <span className="text-3xl font-bold text-white">Bite</span>
              <span className="text-3xl font-bold text-[#E6501B]">Craft</span>
            </div>
            <div className="hidden sm:block text-[#FF7F11] text-xs uppercase tracking-wider">
              Premium Fast Food
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/home" className={getLinkClassName('/home')}>
              Home
            </Link>
            <Link href="/menu" className={getLinkClassName('/menu')}>
              Menu
            </Link>
            <Link href="/about_us" className={getLinkClassName('/about_us')}>
              About Us
            </Link>
            <Link href="/contact_us" className={getLinkClassName('/contact_us')}>
              Contact
            </Link>
            <Link href="/pricing" className={getLinkClassName('/pricing')}>
              Deals
            </Link>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="bg-[#E6501B] hover:bg-[#C3110C] text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button (Hamburger) */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-[#FF7F11] rounded-lg p-2"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-6 space-y-4 animate-fadeIn">
            <Link href="/home" onClick={toggleMenu} className={`block py-2 ${getLinkClassName('/home')}`}>
              Home
            </Link>
            <Link href="/menu" onClick={toggleMenu} className={`block py-2 ${getLinkClassName('/menu')}`}>
              Menu
            </Link>
            <Link href="/about_us" onClick={toggleMenu} className={`block py-2 ${getLinkClassName('/about_us')}`}>
              About Us
            </Link>
            <Link href="/contact_us" onClick={toggleMenu} className={`block py-2 ${getLinkClassName('/contact_us')}`}>
              Contact
            </Link>
            <Link href="/pricing" onClick={toggleMenu} className={`block py-2 ${getLinkClassName('/pricing')}`}>
              Deals
            </Link>
            <button className="w-full bg-[#E6501B] hover:bg-[#C3110C] text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 mt-4">
              Order Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
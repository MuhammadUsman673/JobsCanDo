'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="w-full bg-blue-600/50 backdrop-blur-xl z-50 py-2 transition-all duration-300">
      <div className="max-w-[1440px] h-20 mx-auto px-4 md:px-8 lg:px-[120px] flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            width={48}
            height={48}
            alt="Logo"
            className="w-12 h-12 object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-10">
          <li><Link href="/" className="text-white font-medium hover:text-gray-200 transition-all">Home</Link></li>
          <li><Link href="/how-it-works" className="text-white font-medium hover:text-gray-200 transition-all">How it works</Link></li>
          <li><Link href="/service" className="text-white font-medium hover:text-gray-200 transition-all">Service</Link></li>
          <li><Link href="/top-categories" className="text-white font-medium hover:text-gray-200 transition-all">Top Categories</Link></li>
          <li><Link href="/contact" className="text-white font-medium hover:text-gray-200 transition-all">Contact</Link></li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <Link href="/signin">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-sm">
              Sign In
            </button>
          </Link>
          <Link href="/get-started">
            <button className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300 shadow-md">
              Get Started
            </button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="px-4 py-6 bg-blue-600/60 backdrop-blur-xl">
          <ul className="flex flex-col gap-4">
            <li><Link href="/" onClick={toggleMenu} className="text-white font-medium py-2 hover:text-gray-200">Home</Link></li>
            <li><Link href="/how-it-works" onClick={toggleMenu} className="text-white font-medium py-2 hover:text-gray-200">How it works</Link></li>
            <li><Link href="/service" onClick={toggleMenu} className="text-white font-medium py-2 hover:text-gray-200">Service</Link></li>
            <li><Link href="/top-categories" onClick={toggleMenu} className="text-white font-medium py-2 hover:text-gray-200">Top Categories</Link></li>
            <li><Link href="/contact" onClick={toggleMenu} className="text-white font-medium py-2 hover:text-gray-200">Contact</Link></li>
          </ul>

          <div className="flex flex-col gap-3 mt-6">
            <Link href="/signin">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 shadow-sm">
                Sign In
              </button>
            </Link>
            <Link href="/get-started">
              <button className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 shadow-md">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
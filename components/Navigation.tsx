'use client';

import { useState, useEffect } from 'react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-white/10 backdrop-blur-md border-white/20 shadow-lg'
        : 'bg-transparent'
    }`}>
      <nav className="container-width px-6 lg:px-16">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg shadow-lg shadow-orange-500/25"></div>
            <span className="text-xl font-bold text-white">
              RISE
            </span>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <a href="#programs" className="text-white/90 hover:text-white transition-colors relative group">
              Programs
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#approach" className="text-white/90 hover:text-white transition-colors relative group">
              Teaching Approach
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#faculty" className="text-white/90 hover:text-white transition-colors relative group">
              Faculty
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#results" className="text-white/90 hover:text-white transition-colors relative group">
              Results
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#contact" className="text-white/90 hover:text-white transition-colors relative group">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent transition-all duration-300 group-hover:w-full"></span>
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <button className="hidden lg:block text-white/90 hover:text-white transition-colors">
              Talk to Counselor
            </button>
            <button className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-3 rounded-lg font-medium overflow-hidden group hover:scale-105 hover:shadow-xl hover:shadow-orange-500/25 transition-all duration-300">
              <span className="relative z-10">Enquire Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;

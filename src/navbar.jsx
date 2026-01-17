import React, { useState, useEffect } from 'react';
import logo from './assets/acmw.png'; // Make sure path is correct

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY <= 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ["Home", "About", "Gallery", "Contact"];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out px-10 pt-8
      ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-center gap-10">
        
        {/* Logo - Positioned relative to the nav for centering */}
        <div className="flex-shrink-0">
          <img src={logo} alt="ACM-W Logo" className="w-24 h-24 object-contain" />
        </div>

        {/* Nav Pill */}
        <div className="flex items-center px-10 py-3 bg-white/10 border border-white/20 shadow-2xl backdrop-blur-md rounded-full">
          <ul className="flex gap-8 text-white font-semibold text-sm tracking-widest uppercase">
            {navLinks.map((link) => (
              <li key={link} className="group relative px-4 py-1">
                <div className="absolute inset-0 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 bg-white/10 border border-white/20 rounded-full"></div>
                <a href={`#${link.toLowerCase()}`} className="relative z-10 cursor-pointer transition-all duration-300 group-hover:text-blue-400 block">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </nav>
  );
}
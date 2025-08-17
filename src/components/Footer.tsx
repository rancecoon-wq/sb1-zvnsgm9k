import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' }
  ];

  return (
    <footer className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6 overflow-hidden">
      {/* Minimal elegant background */}
      <div className="absolute inset-0">
        {/* Subtle top border glow */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
        
        {/* Minimal center glow */}
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[150px] bg-gradient-to-r from-yellow-400/6 to-orange-500/6 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <img 
              src="/Logo's.png" 
              alt="The Roundtable Logo" 
             className="w-10 sm:w-12 h-10 sm:h-12 object-contain hover:scale-110 transition-transform duration-300 rounded-xl"
            />
            <span className="text-xl sm:text-2xl font-bold text-white">The Roundtable</span>
          </div>
          
          {/* Legal Links */}
          <div className="flex flex-wrap justify-center gap-x-6 sm:gap-x-8 gap-y-4 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-stone-700/30">
            {legalLinks.map((link, index) => (
              link.href.startsWith('#') ? (
                <a
                  key={index}
                  href={link.href}
                  className="text-stone-500 hover:text-stone-300 hover:scale-105 transition-all duration-300 text-xs sm:text-sm"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  key={index}
                  to={link.href}
                  className="text-stone-500 hover:text-stone-300 hover:scale-105 transition-all duration-300 text-xs sm:text-sm"
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>
          
          {/* Copyright */}
          <div className="text-stone-500 text-center">
            <p className="text-xs sm:text-sm">&copy; 2025 The Roundtable Enterprise. All rights reserved.</p>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
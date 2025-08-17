import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Features', 'Specialists', 'About'];

  return (
    <nav className={`fixed top-2 sm:top-4 left-2 sm:left-4 right-2 sm:right-4 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-stone-950/40 backdrop-blur-xl border border-stone-800/30 rounded-2xl shadow-2xl shadow-black/30' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200">
            <img 
              src="/Logo's.png" 
              alt="The Roundtable Logo" 
             className="w-6 sm:w-8 h-6 sm:h-8 object-contain rounded-lg"
            />
            <span className="text-lg sm:text-xl font-bold text-white">The Roundtable</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center gap-8 h-full">
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#choose-path" className="bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-4 sm:px-6 py-2 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-[#FF9100]/40 text-sm sm:text-base" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
              Join Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-stone-900/95 backdrop-blur-lg border-t border-stone-800/50">
            <div className="px-4 sm:px-6 py-4 space-y-4">
              <div className="pt-4 border-t border-stone-800 space-y-3">
                <a href="#choose-path" className="w-full bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-4 py-2 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-[#FF9100]/40 block text-center text-sm" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
                  Join Now
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
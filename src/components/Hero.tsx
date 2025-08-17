import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

const useScrollAnimation = () => {
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const sections = document.querySelectorAll('[data-animate]');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return visibleSections;
};

const Hero = () => {
  const words = ['Faster', 'Smarter', 'Better'];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const visibleSections = useScrollAnimation();

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setIsVisible(true);
      }, 150); // Half of transition duration for smooth effect
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20 sm:pt-16 overflow-hidden">
      {/* Cinematic Background with Gradient Glows */}
      <div className="absolute inset-0">
        {/* Spotlight effect beaming down from top */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1000px] h-[800px] bg-gradient-to-b from-yellow-400/30 via-orange-500/20 to-transparent rounded-full blur-2xl animate-pulse" style={{animationDuration: '4s'}}></div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[700px] bg-gradient-to-b from-yellow-300/25 via-orange-400/15 to-transparent rounded-full blur-xl animate-pulse" style={{animationDuration: '3.5s', animationDelay: '0.5s'}}></div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-yellow-200/20 via-orange-300/10 to-transparent rounded-full blur-lg animate-pulse" style={{animationDuration: '3s', animationDelay: '1s'}}></div>
        
        {/* Subtle vignette to enhance spotlight effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-stone-950/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/40 via-transparent to-stone-950/40"></div>
      </div>
      
      <div 
        id="hero-content"
        data-animate
        className={`relative z-10 max-w-6xl mx-auto text-center transition-all duration-1000 ${
          visibleSections.has('hero-content') 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-12'
        }`}
      >
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[0.9] tracking-tight">
          Hire and Get Hired
          <br />
          <span 
            className={`bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent transition-opacity duration-300 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {words[currentWordIndex]}
          </span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed font-medium px-2">
          We handle all the <span className="font-bold">sales and filtering</span> — so <span className="font-bold">clients get talent that delivers</span>,
          <br />
          and <span className="font-bold">specialists get work</span> without selling themselves
        </p>
        
        <div className="flex justify-center">
          <a href="#choose-path" className="bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold text-lg sm:text-xl transition-all duration-300 shadow-2xl hover:shadow-[#FF9100]/50 hover:scale-105" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
            Join Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
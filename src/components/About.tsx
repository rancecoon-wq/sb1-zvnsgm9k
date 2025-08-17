import React, { useState, useEffect } from 'react';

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

const About = () => {
  const visibleSections = useScrollAnimation();

  return (
    <section id="about" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Elegant cinematic background */}
      <div className="absolute inset-0">
        {/* Central spotlight effect */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-r from-yellow-400/10 to-orange-500/10 rounded-full blur-3xl"></div>
        
        {/* Dramatic vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/60 via-transparent to-stone-950/60"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-stone-950/60"></div>
        
        {/* Premium texture overlay */}
        <div className={`absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url%28%23noiseFilter%29"/%3E%3C/svg%3E')]`}></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center">
        <div 
          id="about-content"
          data-animate
          className={`relative z-10 transition-all duration-1000 ${
            visibleSections.has('about-content') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
        <div 
          className="inline-block mb-12 hover:scale-110 transition-transform duration-500"
          style={{
            opacity: visibleSections.has('about-content') ? 1 : 0,
            transform: visibleSections.has('about-content') 
              ? 'translateY(0px) scale(1)' 
              : 'translateY(20px) scale(0.9)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 200ms'
          }}
        >
          <img 
            src="/Logo's.png" 
            alt="The Roundtable Logo" 
           className="w-16 h-16 object-contain drop-shadow-2xl rounded-2xl"
          />
        </div>
        
        <div 
          className="space-y-10"
          className="space-y-6 sm:space-y-10"
          style={{
            opacity: visibleSections.has('about-content') ? 1 : 0,
            transform: visibleSections.has('about-content') 
              ? 'translateY(0px)' 
              : 'translateY(30px)',
            transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 400ms'
          }}
        >
          <p 
            className="text-lg sm:text-xl md:text-2xl text-slate-300 leading-relaxed font-light px-2"
            style={{
              opacity: visibleSections.has('about-content') ? 1 : 0,
              transform: visibleSections.has('about-content') 
                ? 'translateY(0px)' 
                : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 600ms'
            }}
          >
            The Roundtable started because we were tired of how job platforms work. 
            Specialists chasing clients. Clients having to spend countless hours filtering through 100 applicants just for them to hire a person who'll either leave in a few months or would not meet expectations.
          </p>
          
          <p 
            className="text-lg sm:text-xl md:text-2xl text-stone-300 leading-relaxed font-light px-2"
            style={{
              opacity: visibleSections.has('about-content') ? 1 : 0,
              transform: visibleSections.has('about-content') 
                ? 'translateY(0px)' 
                : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 800ms'
            }}
          >
            We built The Roundtable to flip the script. Specialists don't sell. Clients don't gamble. 
            We connect the right people, set clear terms, and let the work speak for itself.
          </p>
          
          <p 
            className="text-lg sm:text-xl md:text-2xl text-white font-semibold leading-relaxed transform hover:scale-105 transition-transform duration-300 px-2"
            style={{
              opacity: visibleSections.has('about-content') ? 1 : 0,
              transform: visibleSections.has('about-content') 
                ? 'translateY(0px)' 
                : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 1000ms'
            }}
          >
            This isn't a platform. It's a partnership.
          </p>
          
          <p 
            className="text-2xl sm:text-3xl md:text-4xl bg-gradient-to-r from-yellow-300 via-orange-400 to-yellow-400 bg-clip-text text-transparent font-bold drop-shadow-2xl transform hover:scale-105 transition-transform duration-500 px-2"
            style={{
              opacity: visibleSections.has('about-content') ? 1 : 0,
              transform: visibleSections.has('about-content') 
                ? 'translateY(0px)' 
                : 'translateY(20px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 1200ms'
            }}
          >
            Welcome to The Roundtable.
          </p>
        </div>
        </div>
      </div>
    </section>
  );
};

export default About;
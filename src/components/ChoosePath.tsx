import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Zap, ArrowRight, Search, Handshake, Calendar, MessageCircle, UserCheck } from 'lucide-react';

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

const ChoosePath = () => {
  const visibleSections = useScrollAnimation();

  return (
    <section id="choose-path" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Premium cinematic background */}
      <div className="absolute inset-0">
        {/* Elegant asymmetric glow */}
        <div className="absolute top-1/4 right-1/3 w-[600px] h-[300px] bg-gradient-to-l from-orange-500/12 to-yellow-400/8 rounded-full blur-3xl transform rotate-12"></div>
        
        {/* Subtle vignette effect */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-stone-950/40"></div>
        
        {/* Film grain texture */}
        <div className={`absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url%28%23noiseFilter%29"/%3E%3C/svg%3E')]`}></div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10">
        <div 
          id="choose-path-header"
          data-animate
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${
            visibleSections.has('choose-path-header') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight animate-pulse" style={{textShadow: '0 0 20px rgba(255, 239, 58, 0.8), 0 0 40px rgba(255, 145, 0, 0.6), 0 0 60px rgba(255, 239, 58, 0.4)', animation: 'glow 3s ease-in-out infinite alternate'}}>
            Choose Your Path
          </h2>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-light px-2">
            Whether you need work done or want to do the work, we've got you covered.
          </p>
        </div>
        
        <div 
          id="choose-path-cards"
          data-animate
          className={`grid lg:grid-cols-2 gap-6 sm:gap-8 transition-all duration-1000 delay-300 ${
            visibleSections.has('choose-path-cards') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-12'
          }`}
        >
          {/* Hire a Specialist Card */}
          <div 
            className="group relative bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-stone-600/20 hover:border-yellow-400/40 transition-all duration-700 hover:transform hover:scale-[1.01] overflow-hidden shadow-2xl shadow-stone-900/60"
            style={{
              opacity: visibleSections.has('choose-path-cards') ? 1 : 0,
              transform: visibleSections.has('choose-path-cards') 
                ? 'translateY(0px)' 
                : 'translateY(60px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 500ms'
            }}
          >
            {/* Premium hover effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/8 to-orange-500/8 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Subtle edge lighting */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-4 group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-yellow-500/40">
                  <Users size={24} className="text-white sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Hire a Specialist</h3>
              </div>
              
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 font-light">
                Skip the endless job posts and interviews. Get matched with a vetted specialist who actually knows what they're doing.
              </p>
              
              {/* Steps for Hiring */}
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-2 flex-shrink-0">
                    <Search size={16} className="text-white" />
                  </div>
                  <span className="text-stone-300 font-medium text-sm sm:text-base">Check our Specialists</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-2 flex-shrink-0">
                    <Users size={16} className="text-white" />
                  </div>
                  <span className="text-stone-300 font-medium text-sm sm:text-base">Decide who you'd like to work with</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-2 flex-shrink-0">
                    <Handshake size={16} className="text-white" />
                  </div>
                  <span className="text-stone-300 font-medium text-sm sm:text-base">Let's talk, you decide, they start</span>
                </div>
              </div>
              
              <Link to="/hire-specialist" className="group/btn bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-500 flex items-center gap-3 w-full justify-center shadow-2xl hover:shadow-[#FF9100]/50 hover:scale-105" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
                <span>View Specialists</span>
                <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </div>
          
          {/* Join the Roundtable Card */}
          <div 
            className="group relative bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-stone-600/20 hover:border-orange-400/40 transition-all duration-700 hover:transform hover:scale-[1.01] overflow-hidden shadow-2xl shadow-stone-900/60"
            style={{
              opacity: visibleSections.has('choose-path-cards') ? 1 : 0,
              transform: visibleSections.has('choose-path-cards') 
                ? 'translateY(0px)' 
                : 'translateY(60px)',
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 700ms'
            }}
          >
            {/* Premium hover effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/8 to-yellow-400/8 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            {/* Subtle edge lighting */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-l from-transparent via-orange-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="bg-gradient-to-br from-orange-500 to-yellow-400 rounded-xl p-4 group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-orange-500/40">
                  <Zap size={24} className="text-white sm:w-8 sm:h-8" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">Join the Roundtable</h3>
              </div>
              
              <p className="text-stone-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 font-light">
                We bring in the clients, frame the offer, and close the deal. The best part? You get paid what you ask for.
              </p>
              
              {/* Steps for Joining */}
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-orange-500 to-yellow-400 rounded-full p-2 flex-shrink-0">
                    <Calendar size={16} className="text-white" />
                  </div>
                  <span className="text-stone-300 font-medium text-sm sm:text-base">Schedule a Call With Us</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-orange-500 to-yellow-400 rounded-full p-2 flex-shrink-0">
                    <MessageCircle size={16} className="text-white" />
                  </div>
                  <span className="text-stone-300 font-medium text-sm sm:text-base">We assess communication, reliability, and results</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="bg-gradient-to-br from-orange-500 to-yellow-400 rounded-full p-2 flex-shrink-0">
                    <UserCheck size={16} className="text-white" />
                  </div>
                  <span className="text-stone-300 font-medium text-sm sm:text-base">Sign a Contract, and Get Matched with Top Tier Clients</span>
                </div>
              </div>
              
              <button className="group/btn bg-gradient-to-r from-[#FF9100] to-[#FDEF3A] hover:from-[#FFA632] hover:to-[#FFD520] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-500 flex items-center gap-3 w-full justify-center shadow-2xl hover:shadow-[#FF9100]/50 hover:scale-105" style={{textShadow: '0 4px 12px rgba(0,0,0,0.8), 0 2px 6px rgba(0,0,0,0.9)'}}>
                <Link to="/join-roundtable" className="flex items-center gap-3">
                  <span>Apply Now</span>
                </Link>
                <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        </div>
      </div>
    </section>
  );
};

export default ChoosePath;
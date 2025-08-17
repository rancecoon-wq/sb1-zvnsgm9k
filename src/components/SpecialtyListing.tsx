import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Footer from './Footer';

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

const SpecialtyListing = () => {
  const { specialty } = useParams();
  const visibleSections = useScrollAnimation();

  // Specialist data - you can expand this with more specialists
  const specialistData = {
    'systems-and-automations': [
      {
        id: 'rance-coon',
        name: 'Rance',
        title: 'Systems & Automation Specialist',
        company: 'Monday.com',
        image: '/image50.jpg',
        description: 'Rance helps founders escape operational chaos by building backend systems that scale through Monday.com.',
        longDescription: 'With a background in workflow automation and process optimization, he\'s worked behind the scenes of 7-figure launches and high-volume agencies.',
        approach: 'His approach is simple: fewer moving parts, better output. You\'ll see it in his case studies — and feel it in your calendar.',
        gradient: 'from-orange-500 to-red-500'
      }
    ],
    'social-media': [],
    'video-editing': [],
    'brand-design': [],
    'copywriting': [],
    'funnels': [],
    'websites': [],
    'email-marketing': []
  };

  const getSpecialtyTitle = (slug) => {
    const titles = {
      'systems-and-automations': 'Systems and Automations',
      'social-media': 'Social Media',
      'video-editing': 'Video Editing',
      'brand-design': 'Brand & Design',
      'copywriting': 'Copywriting',
      'funnels': 'Funnels',
      'websites': 'Websites',
      'email-marketing': 'Email Marketing'
    };
    return titles[slug] || 'Specialists';
  };

  const specialists = specialistData[specialty] || [];
  const specialtyTitle = getSpecialtyTitle(specialty);

  return (
    <div className="min-h-screen bg-stone-950">
      {/* Header */}
      <section 
        id="header-section"
        data-animate
        className={`relative pt-24 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden transition-all duration-1000 ${
          visibleSections.has('header-section') 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="absolute inset-0">
          {/* Left to right gradient glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 via-orange-500/10 to-transparent animate-pulse"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-orange-500/5 to-transparent blur-xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <Link to="/hire-specialist" className="inline-flex items-center gap-2 text-stone-400 hover:text-white transition-colors mb-8">
            <ArrowLeft size={20} />
            Go Back
          </Link>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
              {specialtyTitle}
            </span> Specialists
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl font-light px-2">
            Meet our vetted specialists who excel in {specialtyTitle.toLowerCase()}
          </p>
        </div>
      </section>

      {/* Specialists Grid */}
      <section 
        id="specialists-section"
        data-animate
        className={`relative py-12 sm:py-16 px-4 sm:px-6 transition-all duration-1000 delay-300 ${
          visibleSections.has('specialists-section') 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="max-w-7xl mx-auto">
          {specialists.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {specialists.map((specialist, index) => (
                <div 
                  key={index}
                  id={`specialist-card-${index}`}
                  data-animate
                  className="group relative bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl overflow-hidden border border-stone-600/20 hover:border-yellow-400/40 transition-all duration-700 hover:transform hover:scale-[1.02] shadow-2xl shadow-stone-900/60"
                  style={{
                    opacity: visibleSections.has('specialists-section') ? 1 : 0,
                    transform: visibleSections.has('specialists-section') 
                      ? 'translateY(0px)' 
                      : 'translateY(60px)',
                    transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${500 + index * 150}ms`
                  }}
                >
                  {/* Background glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  <div className="relative z-10 p-6 sm:p-8">
                    {/* Profile Image */}
                    <div className="flex justify-center mb-4 sm:mb-6">
                      <div className="relative">
                        <img 
                          src={specialist.image} 
                          alt={specialist.name}
                          className="w-24 sm:w-32 h-24 sm:h-32 rounded-full object-cover border-4 border-stone-700/50 group-hover:border-yellow-400/50 transition-all duration-500 shadow-xl"
                          style={{ transform: 'scale(1.2)' }}
                        />
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>
                    </div>
                    
                    {/* Specialist Info */}
                    <div className="text-center mb-4 sm:mb-6">
                      <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yellow-200 group-hover:to-orange-200 group-hover:bg-clip-text transition-all duration-500">
                        {specialist.name} | {specialist.title}
                      </h3>
                      <p className="text-stone-400 font-medium mb-3 sm:mb-4 text-sm sm:text-base">({specialist.company})</p>
                    </div>
                    
                    {/* Description */}
                    <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                      <p className="text-stone-300 leading-relaxed font-light text-sm sm:text-base">
                        {specialist.description}
                      </p>
                      <p className="text-stone-300 leading-relaxed font-light text-sm sm:text-base">
                        {specialist.longDescription}
                      </p>
                      <p className="text-stone-200 leading-relaxed font-medium text-sm sm:text-base">
                        {specialist.approach}
                      </p>
                    </div>
                    
                    {/* View More Button */}
                    <Link to={`/specialists/${specialty}/${specialist.id}`} className="w-full bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 justify-center shadow-xl hover:shadow-[#FF9100]/50 hover:scale-105 text-sm sm:text-base" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
                      VIEW MORE
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div 
              id="coming-soon-section"
              data-animate
              className="text-center py-12 sm:py-20"
              style={{
                opacity: visibleSections.has('specialists-section') ? 1 : 0,
                transform: visibleSections.has('specialists-section') 
                  ? 'translateY(0px)' 
                  : 'translateY(40px)',
                transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 500ms'
              }}
            >
              <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-8 sm:p-12 border border-stone-600/20 max-w-2xl mx-auto">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">Coming Soon</h3>
                <p className="text-stone-300 mb-6 sm:mb-8 font-light text-sm sm:text-base px-2">
                  We're currently building our network of {specialtyTitle.toLowerCase()} specialists. 
                  Check back soon or contact us to discuss your specific needs.
                </p>
                <button className="bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 mx-auto shadow-xl hover:shadow-[#FF9100]/50 hover:scale-105 text-sm sm:text-base" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
                  Contact Us
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SpecialtyListing;

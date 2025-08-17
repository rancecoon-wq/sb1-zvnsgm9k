import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Video, Palette, PenTool, Settings, Zap, Globe, Mail } from 'lucide-react';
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

const HireSpecialist = () => {
  const visibleSections = useScrollAnimation();

  const specialties = [
    {
      icon: Users,
      slug: "social-media",
      title: "Social Media",
      description: "Content creation, community management, and social strategy",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: Video,
      slug: "video-editing",
      title: "Video Editing",
      description: "Professional video production and post-production services",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: Palette,
      slug: "brand-design",
      title: "Brand & Design",
      description: "Visual identity, graphic design, and brand development",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: PenTool,
      slug: "copywriting",
      title: "Copywriting",
      description: "Sales copy, content writing, and marketing materials",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Settings,
      slug: "systems-and-automations",
      title: "Systems and Automations",
      description: "Workflow optimization and business process automation",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Zap,
      slug: "funnels",
      title: "Funnels",
      description: "Sales funnel design, optimization, and conversion strategy",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Globe,
      slug: "websites",
      title: "Websites",
      description: "Web development, design, and maintenance services",
      gradient: "from-teal-500 to-blue-500"
    },
    {
      icon: Mail,
      slug: "email-marketing",
      title: "Email Marketing",
      description: "Email campaigns, automation, and list management",
      gradient: "from-violet-500 to-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-stone-950">
      {/* Hero Section */}
      <section 
        id="hero-section"
        data-animate
        className={`relative pt-24 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden transition-all duration-1000 ${
          visibleSections.has('hero-section') 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-[1000px] h-[1000px] bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] bg-gradient-to-r from-orange-500/15 to-yellow-400/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold text-white mb-6 sm:mb-8 leading-tight tracking-tight">
            Hire a <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">Specialist</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-8 sm:mb-12 max-w-3xl mx-auto font-light px-2">
            If they're on this page they've already earned it
            <br />
            Only top-tier talents get invited — not everyone makes the cut
          </p>
          
          {/* Specialties Grid */}
          <div 
            id="specialties-grid"
            data-animate
            className={`max-w-7xl mx-auto px-4 sm:px-6 mt-12 sm:mt-20 transition-all duration-1000 delay-300 ${
              visibleSections.has('specialties-grid') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-12'
            }`}
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
              {specialties.map((specialty, index) => (
                <Link
                  to={`/specialists/${specialty.slug}`}
                  key={index}
                  className="group relative block bg-gradient-to-br from-stone-800/40 via-stone-800/20 to-stone-900/40 backdrop-blur-xl rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-stone-700/20 hover:border-stone-600/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl overflow-hidden"
                  style={{ 
                    textDecoration: 'none',
                    opacity: visibleSections.has('specialties-grid') ? 1 : 0,
                    transform: visibleSections.has('specialties-grid') 
                      ? 'translateY(0px)' 
                      : 'translateY(60px)',
                    transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${500 + index * 150}ms`
                  }}
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className={`bg-gradient-to-br ${specialty.gradient} rounded-xl p-3 sm:p-4 inline-block mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-500 shadow-lg`} 
                      style={{
                        boxShadow: specialty.gradient.includes('pink') ? '0 0 20px rgba(236, 72, 153, 0.4), 0 0 40px rgba(244, 63, 94, 0.2)' :
                                 specialty.gradient.includes('purple') && specialty.gradient.includes('indigo') ? '0 0 20px rgba(147, 51, 234, 0.4), 0 0 40px rgba(99, 102, 241, 0.2)' :
                                 specialty.gradient.includes('blue') && specialty.gradient.includes('cyan') ? '0 0 20px rgba(59, 130, 246, 0.4), 0 0 40px rgba(6, 182, 212, 0.2)' :
                                 specialty.gradient.includes('green') && specialty.gradient.includes('emerald') ? '0 0 20px rgba(34, 197, 94, 0.4), 0 0 40px rgba(16, 185, 129, 0.2)' :
                                 specialty.gradient.includes('orange') && specialty.gradient.includes('red') ? '0 0 20px rgba(249, 115, 22, 0.4), 0 0 40px rgba(239, 68, 68, 0.2)' :
                                 specialty.gradient.includes('yellow') && specialty.gradient.includes('orange') ? '0 0 20px rgba(245, 158, 11, 0.4), 0 0 40px rgba(249, 115, 22, 0.2)' :
                                 specialty.gradient.includes('teal') && specialty.gradient.includes('blue') ? '0 0 20px rgba(20, 184, 166, 0.4), 0 0 40px rgba(59, 130, 246, 0.2)' :
                                 specialty.gradient.includes('violet') && specialty.gradient.includes('purple') ? '0 0 20px rgba(139, 92, 246, 0.4), 0 0 40px rgba(147, 51, 234, 0.2)' :
                                 '0 0 20px rgba(255,255,255,0.3), 0 0 40px rgba(255,255,255,0.1)'
                      }}>
                      <specialty.icon size={24} className="text-white drop-shadow-lg animate-pulse group-hover:animate-bounce sm:w-8 sm:h-8" />
                    </div>
                    
                    <h3 className="text-lg sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yellow-200 group-hover:to-orange-200 group-hover:bg-clip-text transition-all duration-500">
                      {specialty.title}
                    </h3>
                    
                    <p className="text-stone-300 leading-relaxed mb-4 sm:mb-6 font-light text-sm sm:text-base">
                      {specialty.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Call to Action - moved to hero section */}
        <div 
          id="cta-section"
          data-animate
          className={`max-w-4xl mx-auto text-center mt-12 sm:mt-20 transition-all duration-1000 delay-700 ${
            visibleSections.has('cta-section') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-8 sm:p-12 border border-stone-600/20 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6">
              Looking For Something Else?
            </h2>
            <p className="text-lg sm:text-xl text-stone-300 mb-6 sm:mb-8 font-light px-2">
              Tell us what you need by contacting us below
            </p>
            <button className="bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 flex items-center gap-3 mx-auto shadow-2xl hover:shadow-[#FF9100]/50 hover:scale-105" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
              Contact Us
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section 
        id="disclaimer-section"
        data-animate
        className={`relative py-12 sm:py-16 px-4 sm:px-6 border-t border-stone-800/30 transition-all duration-1000 delay-900 ${
          visibleSections.has('disclaimer-section') 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-stone-800/20 via-stone-800/10 to-stone-900/20 backdrop-blur-xl rounded-xl sm:rounded-2xl p-6 sm:p-8 border border-stone-700/20">
            <div className="text-stone-400 leading-relaxed space-y-3 sm:space-y-4 text-sm">
              <p>
                The people featured here weren't picked at random — and they didn't submit applications.
              </p>
              <p>
                Each one was selected through a multi-stage screening process designed to evaluate relevant experience, communication, and their ability to collaborate with operators, founders, and teams.
              </p>
              <p>
                We don't guarantee outcomes.
              </p>
              <p>
                But we do assess the fundamentals: their past work, how they approach problem-solving, and how they show up under pressure.
              </p>
              <p>
                You'll find creatives, system-builders, editors, and marketing minds.
              </p>
              <p className="text-stone-300 font-medium">
                Not generic profiles. Not inflated resumes. Just clear, verifiable context so you can make an informed decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HireSpecialist;


import React from 'react';
import { useState, useEffect } from 'react';
import { Target, DollarSign, Shield, Zap } from 'lucide-react';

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

const Features = () => {
  const visibleSections = useScrollAnimation();

  const features = [
    {
      icon: Target,
      title: "Perfect Matches for Clients",
      description: "**Skip job boards** and **unreliable hires**. Get matched with **pre-vetted specialists** who fit your **exact needs and budget**.",
      gradient: "from-yellow-400 to-orange-500"
    },
    {
      icon: Zap,
      title: "Focus on Execution",
      description: "**Specialists** can focus on what they do best — **delivering results**. We handle all the **client acquisition and sales**.",
      gradient: "from-orange-500 to-yellow-400"
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description: "**Clients** pay a **clear monthly rate**. **Specialists** **set their rates**. We add a **fixed margin**. **No hidden fees** or **negotiations**.",
      gradient: "from-yellow-300 to-orange-400"
    },
    {
      icon: Shield,
      title: "Vetted Network",
      description: "**Every specialist** is **pre-screened** for **skills**, **reliability**, and **professionalism**. **Quality over quantity**, always.",
      gradient: "from-orange-400 to-yellow-500"
    }
  ];

  return (
    <section id="features" className="relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Premium cinematic background with enhanced depth */}
      <div className="absolute inset-0">
        {/* Multi-layered spotlight effect from top */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-yellow-400/15 via-orange-500/10 to-transparent rounded-full blur-3xl animate-pulse" style={{animationDuration: '4s'}}></div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-yellow-300/12 via-orange-400/8 to-transparent rounded-full blur-2xl animate-pulse" style={{animationDuration: '3.5s', animationDelay: '0.5s'}}></div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-b from-yellow-200/10 via-orange-300/6 to-transparent rounded-full blur-xl animate-pulse" style={{animationDuration: '3s', animationDelay: '1s'}}></div>
        
        {/* Dramatic vignette effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-stone-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/30 via-transparent to-stone-950/30"></div>
        
        {/* Premium glass morphism overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-stone-900/20 via-transparent to-stone-900/20 backdrop-blur-[0.5px]"></div>
        
        {/* Film grain texture for premium feel */}
        <div className={`absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url%28%23noiseFilter%29"/%3E%3C/svg%3E')]`}></div>
      </div>
      
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10">
        <div 
          id="features-header"
          data-animate
          className={`text-center mb-20 transition-all duration-1000 ${
            visibleSections.has('features-header') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight drop-shadow-2xl">
            Built for Both Sides
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-4xl mx-auto font-light px-2">
            A platform that works for <span className="font-bold">businesses who need work done</span> and <span className="font-bold">specialists who do the work</span>.
          </p>
        </div>
        
        <div 
          id="features-grid"
          data-animate
          className={`grid md:grid-cols-2 gap-6 sm:gap-8 transition-all duration-1000 delay-300 ${
            visibleSections.has('features-grid') 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-12'
          }`}
        >
          {features.map((feature, index) => (
            <div 
              key={index}
             className="group relative bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-stone-600/20 hover:border-yellow-400/40 transition-all duration-700 hover:transform hover:scale-[1.02] shadow-2xl shadow-stone-900/60 hover:shadow-yellow-400/20"
             style={{
               opacity: visibleSections.has('features-grid') ? 1 : 0,
               transform: visibleSections.has('features-grid') 
                 ? 'translateY(0px)' 
                 : 'translateY(40px)',
               transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${500 + index * 200}ms`
             }}
            >
              {/* Enhanced inner glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/8 to-orange-500/8 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              {/* Premium edge lighting */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              <div className="relative z-10">
              <div className="flex items-start gap-4 sm:gap-6">
                <div className={`bg-gradient-to-br ${feature.gradient} rounded-xl p-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-500 shadow-xl shadow-black/40`}>
                  <feature.icon size={24} className="text-white sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yellow-200 group-hover:to-orange-200 group-hover:bg-clip-text transition-all duration-500">
                    {feature.title}
                  </h3>
                  <p className="text-stone-300 leading-relaxed text-base sm:text-lg font-light">
                    <span dangerouslySetInnerHTML={{ 
                      __html: feature.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                    }} />
                  </p>
                </div>
              </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Users, Target, TrendingUp, Shield, Zap, ArrowRight } from 'lucide-react';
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

const JoinRoundtable = () => {
  const visibleSections = useScrollAnimation();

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
          <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-yellow-400/15 to-orange-500/15 rounded-full blur-3xl animate-pulse"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-stone-400 hover:text-white transition-colors mb-8">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
              Join the <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">Roundtable</span>
            </h1>
            <p className="text-lg sm:text-xl text-stone-300 mb-4 font-light px-2">
              For specialists who are tired of chasing clients
            </p>
          </div>
        </div>
      </section>

      {/* Content Cards Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">


          {/* Content Cards */}
          <div 
            id="content-cards"
            data-animate
            className={`space-y-12 sm:space-y-16 transition-all duration-1000 delay-200 ${
              visibleSections.has('content-cards') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Top Row - Cards 1 and 2 */}
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
              {/* Job Platforms Card */}
              <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-stone-600/20 shadow-2xl">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-br from-red-500 to-orange-500 rounded-xl p-3 shadow-xl">
                    <Target size={24} className="text-white" />
                  </div>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6 leading-tight text-center">
                  Job Platforms<br />
                  Aren't Built for People Like You
                </h2>
                
                <p className="text-lg sm:text-xl text-yellow-400 font-bold mb-4 sm:mb-6 text-center">
                  It's not you — it's the SYSTEM
                </p>
                
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-stone-300 leading-relaxed mb-4 sm:mb-6 text-center">
                  <p>Freelance sites reward speed not skill</p>
                  <p>Great specialists get buried, ghosted, or lowballed</p>
                  <p className="text-white font-semibold">We built The Roundtable to flip that</p>
                </div>
                
                <div className="bg-gradient-to-r from-yellow-400/20 to-orange-500/20 rounded-xl p-4 sm:p-6 border border-yellow-400/30">
                  <p className="text-base sm:text-lg text-white font-semibold mb-2 text-center">You don't compete to get picked</p>
                  <p className="text-base sm:text-lg text-yellow-300 font-bold text-center">you get matched because you're the right fit</p>
                </div>
              </div>

              {/* Chase vs Attract Card */}
              <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-stone-600/20 shadow-2xl">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-3 shadow-xl">
                    <TrendingUp size={24} className="text-white" />
                  </div>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6 leading-tight text-center">
                  Most People Chase Clients..<br />
                  <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
                    You'll Start Attracting Them
                  </span>
                </h2>
                
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-stone-300 leading-relaxed mb-4 sm:mb-6 text-center">
                  <p>We don't guarantee clients.</p>
                  <p>We're not a recruiter.</p>
                  <p className="text-white font-semibold">
                    But if you've got the track record,<br />
                    we'll do what most platforms won't:
                  </p>
                  <p className="text-base sm:text-lg text-yellow-400 font-bold">
                    Position you. Promote you.<br />
                    And bring the right clients to you.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 gap-3 sm:gap-4 mt-6 sm:mt-8">
                  <div className="bg-stone-900/40 rounded-xl p-4 border border-stone-700/30">
                    <div className="flex items-center gap-3 mb-3">
                      <Shield size={16} className="text-yellow-400" />
                      <span className="text-white font-semibold">Trust Building</span>
                    </div>
                    <p className="text-stone-300 text-sm sm:text-base">Put you in front of clients who already trust the process</p>
                  </div>
                  
                  <div className="bg-stone-900/40 rounded-xl p-4 border border-stone-700/30">
                    <div className="flex items-center gap-3 mb-3">
                      <Zap size={16} className="text-orange-400" />
                      <span className="text-white font-semibold">No More Selling</span>
                    </div>
                    <p className="text-stone-300 text-sm sm:text-base">Remove the friction of "selling" yourself</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - Card 3 Centered */}
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-xl sm:rounded-2xl p-5 sm:p-6 border border-stone-600/20 shadow-2xl max-w-2xl w-full">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl p-3 shadow-xl">
                    <Users size={24} className="text-white" />
                  </div>
                </div>
                
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6 leading-tight text-center">
                  You've Done the Work<br />
                  Now Get in the <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">Right Room</span>
                </h2>
                
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-stone-300 leading-relaxed mb-6 sm:mb-8 text-center">
                  <p>You've got the skills, experience, and outcomes.</p>
                  <p className="text-white font-semibold">Now it's about leverage.</p>
                  <p>
                    Join a network that respects specialists like you —<br />
                    and helps you build a career not just chase the next paycheck
                  </p>
                </div>
                
                <div className="text-center">
                  <button className="bg-gradient-to-r from-[#FDEF3A] to-[#FF9100] hover:from-[#FFD520] hover:to-[#FFA632] text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 flex items-center gap-3 mx-auto shadow-2xl hover:shadow-[#FF9100]/50 hover:scale-105" style={{textShadow: '0 2px 6px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.5)'}}>
                    <a href="https://calendly.com/rancecoonbusiness/30min" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                      JOIN THE ROUNDTABLE
                    </a>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JoinRoundtable;
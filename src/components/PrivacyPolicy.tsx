import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield, Eye, Users, Lock, Globe, Mail } from 'lucide-react';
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

const PrivacyPolicy = () => {
  const visibleSections = useScrollAnimation();

  const sections = [
    {
      id: 'information-we-collect',
      title: '1. Information We Collect',
      icon: Eye,
      content: (
        <div className="space-y-6">
          <p className="text-stone-300 leading-relaxed">
            We collect only the information we need to provide our services and improve your experience. This may include:
          </p>
          
          <div className="space-y-4">
            <div>
              <h4 className="text-white font-semibold mb-3">Information You Provide Directly:</h4>
              <ul className="space-y-2 text-stone-300">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
                  Name, email address, and contact information
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
                  Business name, role, and hiring needs
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
                  Information submitted through forms or surveys
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
                  Communication via email or during consultation calls
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-3">Information We Collect Automatically:</h4>
              <ul className="space-y-2 text-stone-300">
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                  Browser type and version
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                  IP address
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                  Device information
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                  Pages visited and time spent on our site
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></span>
                  Referring website or URL
                </li>
              </ul>
            </div>
          </div>
          
          <p className="text-stone-300 leading-relaxed">
            We use tools like Google Analytics and session recording software to understand usage patterns and improve performance.
          </p>
        </div>
      )
    },
    {
      id: 'how-we-use',
      title: '2. How We Use Your Information',
      icon: Users,
      content: (
        <div className="space-y-6">
          <p className="text-stone-300 leading-relaxed">We use your information to:</p>
          <ul className="space-y-3 text-stone-300">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Match you with qualified specialists based on your input
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Schedule and conduct match calls
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Respond to inquiries or support requests
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Improve our website, services, and user experience
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Send relevant updates (if you opt-in to receive them)
            </li>
          </ul>
          <p className="text-white font-medium">
            We do not sell, rent, or trade your personal data to third parties for marketing purposes.
          </p>
        </div>
      )
    },
    {
      id: 'how-we-share',
      title: '3. How We Share Information',
      icon: Globe,
      content: (
        <div className="space-y-6">
          <p className="text-stone-300 leading-relaxed">
            We only share your information under these circumstances:
          </p>
          <ul className="space-y-4 text-stone-300">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              <div>
                <strong className="text-white">With vetted Specialists:</strong> We may share your brief or relevant info to assess fit during the matching process.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              <div>
                <strong className="text-white">With service providers:</strong> Such as scheduling or analytics tools that help us operate (e.g., Calendly, Google Workspace).
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              <div>
                <strong className="text-white">When legally required:</strong> If we are required to comply with legal obligations or enforce our Terms of Service.
              </div>
            </li>
          </ul>
          <p className="text-white font-medium">
            All partners we work with are required to handle your data responsibly.
          </p>
        </div>
      )
    },
    {
      id: 'your-rights',
      title: '4. Your Choices and Rights',
      icon: Shield,
      content: (
        <div className="space-y-6">
          <p className="text-stone-300 leading-relaxed">You may:</p>
          <ul className="space-y-3 text-stone-300">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Request access to the data we've collected about you
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Ask us to delete or update your personal information
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Opt out of receiving emails or communication
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Withdraw consent at any time
            </li>
          </ul>
          <p className="text-white font-medium">
            To request access or deletion, email us at{' '}
            <a href="mailto:rancecoon@theroundtableenterprise.com" className="text-yellow-400 hover:text-yellow-300 underline">
              rancecoon@theroundtableenterprise.com
            </a>.
          </p>
        </div>
      )
    },
    {
      id: 'cookies',
      title: '5. Cookies and Tracking',
      icon: Eye,
      content: (
        <div className="space-y-6">
          <p className="text-stone-300 leading-relaxed">
            We use cookies and similar tracking technologies to:
          </p>
          <ul className="space-y-3 text-stone-300">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Understand how visitors use our website
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Improve speed, content, and navigation
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Remember preferences (e.g., dark mode, form entries)
            </li>
          </ul>
          <p className="text-stone-300 leading-relaxed">
            You can control or disable cookies through your browser settings. Some features may not function properly if cookies are disabled.
          </p>
        </div>
      )
    },
    {
      id: 'data-security',
      title: '6. Data Storage and Security',
      icon: Lock,
      content: (
        <div className="space-y-6">
          <p className="text-stone-300 leading-relaxed">
            We store your data using reputable, secure third-party platforms. We take reasonable measures to protect your personal information, including encryption, access controls, and secure communication protocols.
          </p>
          <p className="text-stone-300 leading-relaxed">
            However, no method of transmission or storage is 100% secure. By using our service, you acknowledge this risk.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-stone-950">
      {/* Header */}
      <section 
        id="header-section"
        data-animate
        className={`relative pt-32 pb-16 px-6 overflow-hidden transition-all duration-1000 ${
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
            <div className="flex justify-center mb-6">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-4 shadow-xl">
                <Shield size={32} className="text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-xl text-stone-300 mb-4 font-light">
              Last Updated: 17/08/2025
            </p>
            <div className="max-w-3xl mx-auto text-lg text-stone-300 leading-relaxed space-y-4">
              <p>
                At The Roundtable Enterprise ("we," "us," "our"), we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or use our services.
              </p>
              <p className="text-white font-medium">
                By using our site or submitting your information to us, you agree to the practices described in this Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-16">
          {sections.map((section, index) => (
            <div 
              key={section.id}
              id={section.id}
              data-animate
              className={`transition-all duration-1000 ${
                visibleSections.has(section.id) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-3xl p-8 border border-stone-600/20 shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-3 shadow-xl">
                    <section.icon size={24} className="text-white" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    {section.title}
                  </h2>
                </div>
                {section.content}
              </div>
            </div>
          ))}

          {/* Additional Sections */}
          <div 
            id="additional-sections"
            data-animate
            className={`space-y-16 transition-all duration-1000 ${
              visibleSections.has('additional-sections') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            {/* International Users */}
            <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-3xl p-8 border border-stone-600/20 shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">7. International Users</h2>
              <p className="text-stone-300 leading-relaxed">
                If you are accessing our site from outside the United States, be aware that your information may be transferred to and stored in countries with different data protection laws. By using our site, you consent to this transfer.
              </p>
            </div>

            {/* Third-Party Links */}
            <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-3xl p-8 border border-stone-600/20 shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">8. Third-Party Links</h2>
              <p className="text-stone-300 leading-relaxed">
                Our website may contain links to other websites (e.g., specialists' portfolios or videos). We are not responsible for the privacy practices or content of those third-party sites. Please review their policies separately.
              </p>
            </div>

            {/* Children's Privacy */}
            <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-3xl p-8 border border-stone-600/20 shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">9. Children's Privacy</h2>
              <p className="text-stone-300 leading-relaxed">
                Our services are not directed to children under 18. We do not knowingly collect personal information from anyone under 18. If we learn we've collected data from a minor, we will delete it.
              </p>
            </div>

            {/* Policy Updates */}
            <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-3xl p-8 border border-stone-600/20 shadow-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">10. Policy Updates</h2>
              <p className="text-stone-300 leading-relaxed">
                We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date. Your continued use of our site means you accept the changes.
              </p>
            </div>

            {/* Contact Us */}
            <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-3xl p-8 border border-stone-600/20 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-3 shadow-xl">
                  <Mail size={24} className="text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">11. Contact Us</h2>
              </div>
              <div className="space-y-4">
                <p className="text-stone-300 leading-relaxed">
                  If you have any questions or concerns about this Privacy Policy, contact us at:
                </p>
                <div className="bg-stone-900/40 rounded-xl p-6 border border-stone-700/30">
                  <p className="text-white font-semibold mb-2">The Roundtable Enterprise</p>
                  <p className="text-stone-300">
                    Email:{' '}
                    <a 
                      href="mailto:rancecoon@theroundtableenterprise.com" 
                      className="text-yellow-400 hover:text-yellow-300 underline"
                    >
                      rancecoon@theroundtableenterprise.com
                    </a>
                  </p>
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

export default PrivacyPolicy;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText, Shield, Users, DollarSign, AlertTriangle, Scale, Mail } from 'lucide-react';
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

const TermsConditions = () => {
  const visibleSections = useScrollAnimation();

  const sections = [
    {
      id: 'service-overview',
      title: '1. Service Overview',
      icon: Users,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            The Roundtable Enterprise is a match-based service that connects clients ("you" or "Client") with vetted independent professionals ("Specialists") based on your needs and input. We facilitate the introduction. You decide who to work with. We do not employ, manage, or directly supervise these Specialists.
          </p>
        </div>
      )
    },
    {
      id: 'no-guarantees',
      title: '2. No Guarantees or Promised Outcomes',
      icon: AlertTriangle,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            We do not guarantee specific outcomes, performance levels, revenue increases, or business results. The success of any collaboration between you and a Specialist depends on multiple factors outside of our control — including your communication, expectations, timelines, and scope clarity.
          </p>
          <p className="text-stone-300 leading-relaxed">
            Any case studies, testimonials, or past results mentioned on our site or marketing are for illustrative purposes only. Individual results vary.
          </p>
        </div>
      )
    },
    {
      id: 'payment-fees',
      title: '3. Payment & Fees',
      icon: DollarSign,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            Fees for services are discussed and agreed upon during your consultation call. All fees are final and non-refundable unless otherwise stated in writing.
          </p>
          <p className="text-stone-300 leading-relaxed">
            You are not charged for browsing talent or booking a discovery call. You are only charged if you proceed to hire a Specialist through our platform.
          </p>
        </div>
      )
    },
    {
      id: 'employment-relationship',
      title: '4. No Employment Relationship',
      icon: Users,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            All Specialists are independent contractors. We are not responsible for their actions, performance, or deliverables. We do not manage or oversee their day-to-day work. Any working relationship, including scope, expectations, timelines, and payments, are ultimately between you and the Specialist — facilitated by us.
          </p>
          <p className="text-stone-300 leading-relaxed">
            We are not liable for any issues that arise between you and the Specialist, though we may step in to assist with communication or clarification if needed.
          </p>
        </div>
      )
    },
    {
      id: 'client-responsibilities',
      title: '5. Client Responsibilities',
      icon: Shield,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">You agree to:</p>
          <ul className="space-y-2 text-stone-300">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Provide a clear brief and accurate information about your needs
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Respect timelines and professional conduct
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></span>
              Communicate promptly and respectfully with any matched Specialist
            </li>
          </ul>
          <p className="text-white font-medium">
            Failure to collaborate reasonably may impact the quality or success of your project and may limit our ability to assist.
          </p>
        </div>
      )
    },
    {
      id: 'intellectual-property',
      title: '6. Intellectual Property',
      icon: FileText,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            All content, trademarks, and assets on this Site are the intellectual property of The Roundtable Enterprise or its licensors. You may not reproduce, duplicate, or exploit any part of the service without prior written permission.
          </p>
          <p className="text-stone-300 leading-relaxed">
            All work completed by a Specialist is subject to the individual agreement made between you and that Specialist regarding intellectual property ownership.
          </p>
        </div>
      )
    },
    {
      id: 'confidentiality',
      title: '7. Confidentiality',
      icon: Shield,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            We respect your confidentiality and will not disclose your proprietary business information shared during discovery calls or briefs, except as needed to facilitate matching with a Specialist. Likewise, you agree not to share or misuse any confidential information about our Specialists.
          </p>
        </div>
      )
    },
    {
      id: 'limitation-liability',
      title: '8. Limitation of Liability',
      icon: AlertTriangle,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            To the fullest extent permitted by law, The Roundtable Enterprise is not liable for any indirect, incidental, or consequential damages, including loss of revenue or data, resulting from use of our services or any hiring decision you make.
          </p>
        </div>
      )
    },
    {
      id: 'right-refuse',
      title: '9. Right to Refuse Service',
      icon: Shield,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            We reserve the right to decline or discontinue service to any user or client at our sole discretion if we determine there is a misalignment, breach of conduct, or risk to our reputation or network.
          </p>
        </div>
      )
    },
    {
      id: 'changes-terms',
      title: '10. Changes to These Terms',
      icon: FileText,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            We may update these Terms from time to time. If changes are made, we'll update the date at the top of this page. Continued use of our services or Site constitutes your acceptance of the updated Terms.
          </p>
        </div>
      )
    },
    {
      id: 'governing-law',
      title: '11. Governing Law',
      icon: Scale,
      content: (
        <div className="space-y-4">
          <p className="text-stone-300 leading-relaxed">
            These Terms shall be governed and construed in accordance with the laws of the Philippines, without regard to its conflict of law provisions.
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
                <FileText size={32} className="text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
              Terms & Conditions
            </h1>
            <p className="text-xl text-stone-300 mb-4 font-light">
              Last Updated: 17/08/2025
            </p>
            <div className="max-w-3xl mx-auto text-lg text-stone-300 leading-relaxed space-y-4">
              <p>
                Welcome to The Roundtable Enterprise ("we," "us," or "our"). Please read these Terms & Conditions ("Terms") carefully before using our services or this website (the "Site"). By accessing or using any part of the Site or our services, you agree to be bound by these Terms.
              </p>
              <p className="text-white font-medium">
                If you do not agree with these Terms, do not use the Site or our services.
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

          {/* Contact Section */}
          <div 
            id="contact-section"
            data-animate
            className={`transition-all duration-1000 ${
              visibleSections.has('contact-section') 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="bg-gradient-to-br from-stone-800/60 via-stone-800/30 to-stone-900/60 backdrop-blur-xl rounded-3xl p-8 border border-stone-600/20 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-3 shadow-xl">
                  <Mail size={24} className="text-white" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">12. Contact</h2>
              </div>
              <div className="space-y-4">
                <p className="text-stone-300 leading-relaxed">
                  For questions about these Terms, please contact:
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

export default TermsConditions;
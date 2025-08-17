import React from 'react';

const TrustedBy = () => {
  const logos = [
    'TechCorp',
    'InnovateLab',
    'GrowthCo',
    'StartupX',
    'ScaleUp',
    'NextGen'
  ];

  return (
    <section className="py-16 px-6 border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-slate-400 text-lg font-medium mb-12">
          Trusted by growing businesses and independent specialists
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {logos.map((logo, index) => (
            <div 
              key={index}
              className="bg-slate-800/30 backdrop-blur-sm rounded-xl px-6 py-4 border border-slate-700/30 hover:border-slate-600/50 transition-all duration-300 hover:bg-slate-700/30"
            >
              <div className="text-slate-400 font-semibold text-sm">
                {logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
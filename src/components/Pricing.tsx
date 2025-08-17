import React from 'react';
import { Check, ArrowRight, Star } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      description: "Best for small businesses testing their first specialist.",
      price: "₱100k",
      detail: "₱70k + ₱30k margin",
      period: "/month",
      buttonText: "Get Started",
      buttonColor: "bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800",
      features: [
        "1 dedicated specialist",
        "Monthly retainer model",
        "Direct communication",
        "Performance tracking"
      ]
    },
    {
      name: "Growth",
      description: "For teams that need more consistent execution across multiple tasks.",
      price: "₱170k",
      detail: "₱140k + ₱30k margin",
      period: "/month",
      buttonText: "Scale With Us",
      buttonColor: "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700",
      featured: true,
      features: [
        "2-3 dedicated specialists",
        "Priority matching",
        "Advanced reporting",
        "Account management",
        "Flexible scaling"
      ]
    },
    {
      name: "Enterprise",
      description: "Custom setups for larger operations and long-term partnerships.",
      price: "₱240k+",
      detail: "₱210k + ₱30k margin",
      period: "/month",
      buttonText: "Talk to Us",
      buttonColor: "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700",
      features: [
        "Multiple specialists",
        "Custom workflows",
        "Dedicated success manager",
        "SLA guarantees",
        "Custom integrations"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Clear, Simple Pricing
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto font-light">
            Every plan is monthly. Specialists set their rates. We add a flat ₱30k margin.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-3xl p-8 border transition-all duration-500 hover:transform hover:scale-[1.02] ${
                plan.featured 
                  ? 'bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border-indigo-500/50 ring-2 ring-indigo-500/20 shadow-2xl shadow-indigo-500/10' 
                  : 'bg-slate-800/30 backdrop-blur-sm border-slate-700/30 hover:border-slate-600/50 hover:bg-slate-700/30'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    <Star size={16} />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-300 mb-6 font-light">{plan.description}</p>
                
                <div className="mb-2">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400">{plan.period}</span>
                </div>
                <p className="text-sm text-slate-400">{plan.detail}</p>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <div className="bg-green-500/20 rounded-full p-1">
                      <Check size={16} className="text-green-400" />
                    </div>
                    <span className="text-slate-300 font-light">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={`group ${plan.buttonColor} text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center gap-3 w-full justify-center shadow-xl`}>
                {plan.buttonText}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
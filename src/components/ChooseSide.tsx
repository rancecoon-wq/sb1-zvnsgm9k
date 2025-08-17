import React from 'react';
import { Users, Zap, ArrowRight } from 'lucide-react';

const ChooseSide = () => {
  return (
    <section className="py-24 px-6 bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Choose Your Side of the Table
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            The Roundtable works for both — the ones who need work done and the ones who do the work.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Hire a Specialist Card */}
          <div className="bg-gradient-to-br from-purple-900/50 to-slate-800 rounded-3xl p-10 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-purple-600 rounded-xl p-3">
                <Users size={32} className="text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white">Hire a Specialist</h3>
            </div>
            
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Skip the endless job posts and interviews. Get matched with a vetted specialist who actually knows what they're doing. Pay one monthly fee. Get consistent results.
            </p>
            
            <button className="group bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-3 w-full justify-center">
              Hire a Specialist
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          {/* Join the Roundtable Card */}
          <div className="bg-gradient-to-br from-green-900/50 to-slate-800 rounded-3xl p-10 border border-green-500/30 hover:border-green-500/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-green-600 rounded-xl p-3">
                <Zap size={32} className="text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white">Join the Roundtable</h3>
            </div>
            
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              No more cold DMs. No more pitching. We bring the clients, you bring the work. You set your rate. We handle everything else.
            </p>
            
            <button className="group bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-3 w-full justify-center">
              Join the Roundtable
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseSide;
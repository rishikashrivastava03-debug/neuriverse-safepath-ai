import { motion } from 'motion/react';
import { BrainCircuit, Activity, Zap, ShieldAlert, Cpu, Layers, TrendingUp } from 'lucide-react';

export default function AIRiskAnalysis() {
  return (
    <div className="space-y-10">
      <header>
        <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
          <span className="text-neon-purple">Neural</span> Predictive Engine
        </h2>
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-xs mt-2">
          Real-time Risk Simulation • Probability Matrix v4.2
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <section className="glass-card p-8 rounded-[2.5rem] border-neon-purple/20">
            <div className="flex items-center gap-3 mb-8">
              <Cpu className="text-neon-purple" size={24} />
              <h3 className="font-black text-xl uppercase tracking-tighter italic">Risk Core</h3>
            </div>
            
            <div className="space-y-8">
              <div>
                 <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">Safety Probability</span>
                    <span className="text-neon-purple font-black italic text-2xl">98.2%</span>
                 </div>
                 <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '98.2%' }}
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
                    />
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Crowd Density</p>
                    <p className="font-black text-emerald-400 italic">Optimal</p>
                 </div>
                 <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Optical Lux</p>
                    <p className="font-black text-amber-400 italic">740 lm</p>
                 </div>
              </div>

              <div className="p-4 bg-neon-purple/5 border border-neon-purple/20 rounded-2xl text-xs text-slate-300 leading-relaxed italic">
                AI Agent concludes 0.02% risk variance on current quadrant. System monitoring for abrupt crowd shift.
              </div>
            </div>
          </section>

          <section className="glass-card p-8 rounded-[2.5rem] bg-gradient-to-br from-neon-purple/20 to-transparent">
             <div className="flex items-center gap-3 mb-6 font-black uppercase text-sm tracking-tighter italic text-white">
                <ShieldAlert size={20} className="text-neon-purple" />
                Threat Heatmap
             </div>
             <div className="flex flex-col gap-3">
                {[
                  { area: 'Block-C Market', risk: '2.4%', color: 'text-emerald-500' },
                  { area: 'Railway Crossing', risk: '12.8%', color: 'text-amber-500' },
                  { area: 'North Park Alley', risk: '42.1%', color: 'text-rose-500' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/5">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.area}</span>
                    <span className={`font-black italic ${item.color}`}>{item.risk}</span>
                  </div>
                ))}
             </div>
          </section>
        </div>

        <div className="lg:col-span-2 space-y-8">
           <section className="glass-card rounded-[3rem] overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8">
                 <Activity size={100} className="text-neon-purple/10 -rotate-12" />
              </div>
              <div className="p-10 relative z-10">
                 <header className="flex justify-between items-start mb-12">
                   <div>
                      <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">Neural Safe-Path Projection</h3>
                      <p className="text-[10px] text-neon-blue font-bold uppercase tracking-[0.4em] mt-2">Active Path Simulation: South Mumbai Grid</p>
                   </div>
                   <div className="bg-neon-purple/10 text-neon-purple text-[10px] font-black px-4 py-1.5 rounded-full border border-neon-purple/20 uppercase tracking-[0.2em] animate-pulse">
                      Sim Active
                   </div>
                 </header>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                       <div className="p-6 bg-white/[0.03] border border-white/5 rounded-[2rem] hover:border-neon-blue/30 transition-all group">
                          <header className="flex justify-between items-center mb-4">
                             <div className="p-2 bg-neon-blue/10 rounded-lg text-neon-blue group-hover:scale-110 transition-transform">
                                <Zap size={18} />
                             </div>
                             <span className="text-emerald-400 font-black italic text-lg">99%</span>
                          </header>
                          <h4 className="font-black text-white uppercase italic tracking-tighter mb-1">Primary Route (Elite)</h4>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Via Marine Lines • CCTV Secured</p>
                       </div>
                       <div className="p-6 bg-white/[0.03] border border-white/5 rounded-[2rem] opacity-40 hover:opacity-100 transition-all">
                          <header className="flex justify-between items-center mb-4">
                             <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                                <Layers size={18} />
                             </div>
                             <span className="text-amber-400 font-black italic text-lg">64%</span>
                          </header>
                          <h4 className="font-black text-white uppercase italic tracking-tighter mb-1">Alt Path (Sub-Optimal)</h4>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Via Girgaon • Reduced Lighting</p>
                       </div>
                    </div>

                    <div className="glass-card p-6 rounded-[2rem] bg-slate-900 border-white/5">
                       <h4 className="font-black text-[10px] text-slate-500 uppercase tracking-[0.2em] mb-6">Simulation Analytics</h4>
                       <div className="space-y-4">
                          {[
                            { label: 'Neural Confidence', val: '0.9997' },
                            { label: 'Latency', val: '14ms' },
                            { label: 'Compute Unit', val: 'NV-H100' },
                            { label: 'Encryption', val: 'AES-512' },
                          ].map((stat, i) => (
                            <div key={i} className="flex justify-between py-3 border-b border-white/5 last:border-0 font-mono">
                               <span className="text-[10px] text-slate-500 uppercase font-bold">{stat.label}</span>
                               <span className="text-neon-purple text-xs font-bold">{stat.val}</span>
                            </div>
                          ))}
                       </div>
                       <button className="w-full mt-8 bg-neon-purple text-white font-black py-4 rounded-xl shadow-xl shadow-neon-purple/10 hover:bg-white hover:text-slate-950 transition-all text-xs uppercase tracking-widest italic">
                          Clear Cache & Reroute
                       </button>
                    </div>
                 </div>
              </div>
           </section>

           <section className="p-8 glass-card rounded-[2.5rem] border-l-4 border-l-neon-blue">
              <div className="flex items-center gap-4">
                 <TrendingUp className="text-neon-blue" size={32} />
                 <div>
                    <h3 className="font-black text-white uppercase italic tracking-tighter text-xl">Crowd Intelligence</h3>
                    <p className="text-slate-400 text-sm italic">Current density in <span className="text-neon-blue font-bold">Colaba Market</span> is spiking. System suggests immediate tracking initiation if entering geofence.</p>
                 </div>
              </div>
           </section>
        </div>
      </div>
    </div>
  );
}

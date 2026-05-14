import { motion } from 'motion/react';
import React, { useState } from 'react';
import { 
  Search, 
  Map as MapIcon, 
  Send, 
  AlertTriangle, 
  ShieldCheck, 
  Clock, 
  Navigation,
  BrainCircuit,
  Activity,
  Layers,
  MapPinned
} from 'lucide-react';

export default function NavigationMap() {
  const [destination, setDestination] = useState('');
  const [isCalculated, setIsCalculated] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;
    setIsCalculated(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-140px)]">
      <div className="lg:col-span-4 space-y-6 flex flex-col h-full uppercase tracking-widest">
        <section className="glass-card p-8 rounded-[2.5rem] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <BrainCircuit size={40} className="text-neon-blue" />
          </div>
          <h3 className="font-black text-xl mb-6 flex items-center gap-2 italic uppercase tracking-tighter text-white">
             <Navigation size={22} className="text-neon-blue" />
             Neural Pathing
          </h3>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center text-slate-400 group-focus-within:text-neon-blue transition-colors">
                <Search size={18} />
              </div>
              <input 
                type="text" 
                placeholder="Target Destination" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue/50 outline-none text-sm font-bold placeholder:text-slate-600 transition-all italic tracking-wide"
              />
            </div>
            <button className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 font-black py-4 rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-neon-blue/20 uppercase tracking-[0.2em] text-xs italic">
              Analyze Safe Trajectory
            </button>
          </form>
        </section>

        {isCalculated && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar"
          >
            <div className="glass-card p-6 rounded-[2rem] border-neon-blue/30 relative group cursor-pointer hover:bg-white/[0.02] transition-all">
              <div className="absolute top-0 right-0 px-4 py-1.5 bg-neon-blue text-slate-950 text-[9px] font-black uppercase tracking-widest rounded-bl-xl italic">
                AI Optimal
              </div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-emerald-400 font-black text-2xl italic tracking-tighter">98.8% <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest not-italic">Safety</span></span>
              </div>
              <p className="font-black text-white text-lg tracking-tight italic uppercase">Via Western Express Hwy</p>
              <div className="flex gap-4 mt-3 text-[10px] text-slate-500 font-black uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><Clock size={14} className="text-neon-blue" /> 24m Arrival</span>
                <span className="flex items-center gap-1.5"><MapIcon size={14} className="text-neon-blue" /> 8.4 km</span>
              </div>
            </div>

            <div className="glass-card p-6 rounded-[2rem] border-white/5 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <span className="text-amber-400 font-black text-2xl italic tracking-tighter">72.1% <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest not-italic">Safety</span></span>
              </div>
              <p className="font-black text-white text-lg tracking-tight italic uppercase">Via SV Road (Local)</p>
              <div className="flex gap-4 mt-3 text-[10px] text-slate-500 font-black uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><Clock size={14} /> 36m Arrival</span>
                <span className="flex items-center gap-1.5"><MapIcon size={14} /> 6.2 km</span>
              </div>
            </div>
          </motion.div>
        )}

        <div className="mt-auto pt-6 flex gap-3 pb-4">
          <button className="flex-1 glass-card flex items-center justify-center gap-2 py-4 rounded-2xl text-slate-400 hover:text-white transition-all text-[10px] uppercase tracking-[0.2em] font-black italic">
            <Send size={16} /> Share Live Link
          </button>
          <button className="glass-card p-4 rounded-2xl text-neon-blue border-neon-blue/20 hover:bg-neon-blue/10 transition-all">
            <Activity size={20} />
          </button>
        </div>
      </div>

      <div className="lg:col-span-8 glass-card rounded-[3rem] relative overflow-hidden group shadow-inner">
        <div className="absolute inset-0 bg-[#0a0b0d]">
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{backgroundImage: 'radial-gradient(circle, #00f2ff 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
          
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M 100 400 L 250 350 L 400 450 L 550 300 L 700 400 L 900 350" 
              stroke="#00f2ff" 
              strokeWidth="6" 
              fill="none" 
              strokeLinecap="round"
              className="glow-blue"
            />
          </svg>

          <div className="absolute left-[100px] top-[400px] -translate-x-1/2 -translate-y-1/2">
             <div className="w-12 h-12 bg-neon-blue/20 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-4 h-4 bg-neon-blue rounded-full border-2 border-white glow-blue" />
             </div>
          </div>

          <div className="absolute left-[900px] top-[350px] -translate-x-1/2 -translate-y-1/2">
             <MapPinned size={32} className="text-neon-purple animate-bounce" />
          </div>

          <div className="absolute top-8 left-8 flex gap-4">
             <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3 backdrop-blur-md">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className="text-[10px] font-black text-white uppercase tracking-widest italic">Live Neural Link: 99% Conf.</span>
             </div>
          </div>

          <div className="absolute bottom-10 inset-x-0 flex justify-center gap-4">
             <button className="glass-card px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] italic hover:bg-white hover:text-slate-950 transition-all">
                Recenter Neural Node
             </button>
             <button className="bg-neon-blue text-slate-950 px-12 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] italic hover:scale-105 active:scale-95 transition-all shadow-xl shadow-neon-blue/30">
                Initiate Guided Transit
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

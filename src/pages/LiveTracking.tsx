import { motion } from 'motion/react';
import { MapPin, Navigation, Phone, Share2, Shield, Radio, Activity, Clock } from 'lucide-react';

interface LiveTrackingProps {
  name: string;
}

export default function LiveTracking({ name }: LiveTrackingProps) {
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
            Live <span className="text-neon-blue">Neural</span> Tracking
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-xs mt-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Active Uplink • En-route to: South Mumbai Office
          </p>
        </div>
        <div className="flex gap-3">
           <button className="glass-card px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:border-rose-500/50 transition-all text-rose-400">
             <Shield size={16} /> Force Stop
           </button>
           <button className="bg-neon-blue text-slate-950 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-[0_0_20px_rgba(0,242,255,0.3)]">
             Share Tracker
           </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-280px)]">
         <div className="lg:col-span-8 glass-card rounded-[3rem] relative overflow-hidden bg-slate-900 border-white/5">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none" />
            
            {/* Mock Map with Movement */}
            <div className="absolute inset-0 flex items-center justify-center">
               <svg className="w-full h-full opacity-20">
                  <path d="M 0 400 L 200 450 L 400 350 L 600 500 L 1000 400" stroke="#00f2ff" strokeWidth="2" fill="none" strokeDasharray="10 10" />
               </svg>
               
               <motion.div 
                  animate={{ x: [-200, 200], y: [100, -50] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="relative"
               >
                  <div className="w-16 h-16 bg-neon-blue/20 rounded-full flex items-center justify-center animate-pulse">
                     <div className="w-6 h-6 bg-neon-blue rounded-full border-4 border-white glow-blue shadow-[0_0_20px_rgba(0,242,255,0.8)]" />
                  </div>
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2 glass-card px-3 py-1.5 rounded-lg whitespace-nowrap">
                     <p className="text-[9px] font-black text-white uppercase italic tracking-tighter">{name} (You)</p>
                  </div>
               </motion.div>
            </div>

            <div className="absolute bottom-8 left-8 flex flex-col gap-3">
               <div className="glass-card p-4 rounded-2xl flex items-center gap-4 border-emerald-500/20 backdrop-blur-md">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                     <Navigation size={20} />
                  </div>
                  <div>
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Next Turn</p>
                     <p className="text-sm font-black text-white italic capitalize">Right onto Marine Drive in 200m</p>
                  </div>
               </div>
            </div>

            <div className="absolute top-8 right-8 flex gap-4">
                <div className="glass-card px-4 py-2 rounded-xl flex items-center gap-3">
                   <Clock size={14} className="text-neon-blue" />
                   <span className="text-[10px] font-black text-white uppercase tracking-widest italic">ETA: 12 Mins</span>
                </div>
            </div>
         </div>

         <div className="lg:col-span-4 space-y-6 flex flex-col h-full">
            <section className="glass-card p-8 rounded-[2.5rem] flex-1">
               <h3 className="font-black text-xl uppercase tracking-tighter italic mb-8 flex items-center justify-between">
                  Connected Guardians
                  <span className="text-neon-blue text-[10px] animate-pulse uppercase tracking-[0.2em] font-black italic">Live</span>
               </h3>

                <div className="space-y-4">
                  {[
                    { name: 'Arjun Shrivastava', status: 'Tracking Active', loc: 'Home', initial: 'A' },
                    { name: 'Dr. Aarav Singh', status: 'Watching Link', loc: 'Office', initial: 'AS' },
                  ].map((guardian, i) => (
                    <div key={i} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-4 group">
                       <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center text-neon-blue font-black group-hover:scale-110 transition-transform">
                          {guardian.initial}
                       </div>
                       <div className="flex-1 min-w-0">
                          <p className="text-sm font-black text-white uppercase italic tracking-tight">{guardian.name}</p>
                          <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mt-1">{guardian.status}</p>
                       </div>
                       <button className="p-2.5 rounded-lg bg-white/5 text-slate-500 hover:text-neon-blue transition-colors">
                          <Phone size={16} />
                       </button>
                    </div>
                  ))}
               </div>

               <button className="w-full mt-6 py-4 border-2 border-dashed border-white/10 rounded-2xl text-slate-500 text-[10px] uppercase font-black tracking-widest hover:border-neon-blue/30 hover:text-neon-blue transition-all">
                  + Signal New Guardian
               </button>
            </section>

            <section className="glass-card p-6 rounded-[2.5rem] bg-gradient-to-br from-neon-blue/10 to-transparent">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-neon-blue/10 flex items-center justify-center text-neon-blue animate-pulse">
                     <Radio size={24} />
                  </div>
                  <div>
                     <h4 className="font-black text-white uppercase italic tracking-tighter">Neural Broadcast</h4>
                     <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1 italic">Freq: 5.4GHz • Encrypted</p>
                  </div>
               </div>
               <div className="mt-6 flex gap-2">
                  <button className="flex-1 bg-white/5 border border-white/10 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-slate-950 transition-all">
                     View Raw Data
                  </button>
                  <button className="p-3 bg-neon-blue rounded-xl text-slate-950 shadow-lg shadow-neon-blue/20">
                     <Share2 size={16} />
                  </button>
               </div>
            </section>
         </div>
      </div>
    </div>
  );
}

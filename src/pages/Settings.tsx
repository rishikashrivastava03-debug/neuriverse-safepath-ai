import { motion } from 'motion/react';
import { User, Bell, Shield, Lock, Eye, Smartphone, Zap, Cpu, Map, Save, CheckCircle2 } from 'lucide-react';
import { getUserName, saveUserName } from '../lib/storage';
import React, { useState } from 'react';

interface SettingsProps {
  onNameChange: (name: string) => void;
}

export default function Settings({ onNameChange }: SettingsProps) {
  const [name, setName] = useState(getUserName());
  const [isEditing, setIsEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  const handleSaveName = () => {
    setSaveStatus('saving');
    saveUserName(name);
    onNameChange(name);
    setTimeout(() => {
      setSaveStatus('saved');
      setIsEditing(false);
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto py-4">
      <header className="mb-10">
        <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
          <span className="text-neon-blue">Neural</span> Configuration
        </h2>
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px] mt-2">
          Subsystem Parameter Modification • Priority: Alpha
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* ... (sidebar menu remains same) */}
        <div className="lg:col-span-1">
          <nav className="flex flex-col gap-2">
            {[
              { label: 'Neural Profile', icon: User, active: true },
              { label: 'Emergency Hooks', icon: Shield, active: false },
              { label: 'Privacy Crypt', icon: Lock, active: false },
              { label: 'Guardians Sync', icon: Eye, active: false },
              { label: 'Device Uplink', icon: Smartphone, active: false },
            ].map((item) => (
              <button key={item.label} className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all font-black text-[10px] uppercase tracking-[0.2em] italic ${
                item.active 
                  ? 'bg-neon-blue text-slate-950 shadow-[0_0_30px_rgba(0,242,255,0.2)]' 
                  : 'text-slate-500 hover:bg-white/5 hover:text-white'
              }`}>
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="lg:col-span-3 space-y-8">
          <section className="glass-card p-10 rounded-[3rem] relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-10">
                <Cpu size={120} className="text-neon-blue" />
             </div>
             
             <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                <div className="relative group">
                   <div className="absolute inset-0 bg-gradient-to-br from-neon-blue to-neon-purple rounded-[2rem] blur-xl opacity-30 group-hover:opacity-60 transition-opacity" />
                   <div className="w-32 h-32 rounded-[2.5rem] bg-slate-900 border-2 border-neon-blue/30 flex items-center justify-center font-black text-3xl text-neon-blue relative z-10">
                      {initials}
                   </div>
                   <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-neon-blue rounded-xl flex items-center justify-center text-slate-950 border-4 border-slate-950 z-20 hover:scale-110 transition-transform">
                      <Zap size={18} />
                   </button>
                </div>

                <div className="flex-1 text-center md:text-left">
                   {isEditing ? (
                     <div className="flex items-center gap-3">
                       <input 
                         type="text" 
                         value={name}
                         onChange={(e) => setName(e.target.value)}
                         className="text-3xl font-black bg-white/5 border border-neon-blue/50 rounded-xl px-4 py-1 text-white italic uppercase tracking-tighter outline-none focus:ring-1 focus:ring-neon-blue"
                         autoFocus
                       />
                       <button 
                        onClick={handleSaveName}
                        className="p-2 bg-neon-blue text-slate-950 rounded-xl hover:scale-110 transition-transform"
                       >
                         {saveStatus === 'saving' ? <Cpu className="animate-spin" size={20} /> : <Save size={20} />}
                       </button>
                     </div>
                   ) : (
                     <div className="flex items-center justify-center md:justify-start gap-4">
                       <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">{name}</h3>
                       <button 
                        onClick={() => setIsEditing(true)}
                        className="text-[10px] font-black text-neon-blue hover:text-white transition-colors uppercase tracking-widest"
                       >
                         [Edit Identity]
                       </button>
                     </div>
                   )}
                   
                   {saveStatus === 'saved' && (
                     <div className="flex items-center gap-2 text-emerald-500 text-[10px] font-black uppercase tracking-widest mt-2">
                       <CheckCircle2 size={12} /> Identity Updated
                     </div>
                   )}

                   <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3">

                      <span className="bg-neon-blue/10 text-neon-blue text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-neon-blue/20">Citizen ID: IND-0042</span>
                      <span className="bg-emerald-500/10 text-emerald-500 text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-500/20">Verified Guardian</span>
                      <span className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Member Since 2024</span>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                       <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Primary Node</p>
                          <p className="text-sm font-bold text-white uppercase italic">South Mumbai Grid</p>
                       </div>
                       <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Risk Immunity</p>
                          <p className="text-sm font-bold text-emerald-400 uppercase italic">Gold Tier-1</p>
                       </div>
                   </div>
                </div>
             </div>

             <div className="mt-12 pt-12 border-t border-white/5 space-y-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="max-w-md">
                    <h4 className="font-black text-white uppercase tracking-tighter italic text-lg mb-1">AI Safety Threshold</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-bold uppercase tracking-widest opacity-60">System and route recommendations will filter based on this neural limit.</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-neon-blue font-black italic text-3xl">88%</span>
                    <input 
                      type="range" 
                      min="0" max="100" defaultValue="88"
                      className="w-48 appearance-none bg-slate-800 h-1.5 rounded-full accent-neon-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="space-y-6">
                      <h4 className="font-black text-white uppercase tracking-tighter italic mb-4">Notification Protocols</h4>
                      {[
                        { title: 'Neural Warning Broadcast', checked: true },
                        { title: 'Path Deviation Alert', checked: true },
                        { title: 'Silent Guardian Sync', checked: false },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                           <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{item.title}</span>
                           <div className={`w-12 h-6 rounded-full relative transition-all cursor-pointer ${item.checked ? 'bg-neon-blue' : 'bg-slate-800'}`}>
                              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${item.checked ? 'left-7 shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'left-1'}`} />
                           </div>
                        </div>
                      ))}
                   </div>

                   <div className="space-y-6">
                      <h4 className="font-black text-white uppercase tracking-tighter italic mb-4">Indian Region Adaptations</h4>
                      <div className="glass-card p-6 rounded-2xl border-white/10 flex items-center justify-between group cursor-pointer hover:border-amber-400/30 transition-all">
                         <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-400/10 rounded-xl text-amber-400">
                               <Map size={20} />
                            </div>
                            <div>
                               <p className="text-[10px] font-black text-white uppercase tracking-widest italic leading-tight">Secondary Focus</p>
                               <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">New Delhi Grid (Active)</p>
                            </div>
                         </div>
                         <button className="text-[10px] font-black text-amber-400 uppercase tracking-[0.2em]">Switch</button>
                      </div>
                      <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 flex items-center gap-4">
                         <div className="p-3 bg-rose-500/10 rounded-xl text-rose-500">
                            <Shield size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest italic leading-tight">112 India Linkage</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Verified & Active</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="pt-10 flex gap-4">
                   <button className="flex-1 bg-neon-blue text-slate-950 font-black py-4 rounded-2xl uppercase tracking-[0.3em] italic text-xs hover:bg-white transition-all">
                      Save Subsystem State
                   </button>
                   <button className="px-10 bg-white/5 border border-white/5 text-slate-500 font-black py-4 rounded-2xl uppercase tracking-[0.3em] italic text-xs hover:text-white transition-all">
                      Diagnostics
                   </button>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}

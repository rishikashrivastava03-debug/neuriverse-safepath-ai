import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, ShieldCheck, Mail, Lock, ArrowRight, Fingerprint } from 'lucide-react';

interface LoginProps {
  onLogin: (name: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate neural authentication
    setTimeout(() => {
      onLogin(name || email.split('@')[0]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#07080a] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-purple/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{backgroundImage: 'radial-gradient(circle, #00f2ff 1px, transparent 1px)', backgroundSize: '50px 50px'}} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md p-10 rounded-[3rem] relative z-10 border-white/5"
      >
        <header className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-neon-blue to-neon-purple rounded-2xl glow-blue mb-6">
            <Cpu size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">
            Neural <span className="text-neon-blue">Uplink</span>
          </h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.4em] mt-3">
            NeuriVerse SafePath AI • Auth Phase
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Display Name</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center text-slate-500 group-focus-within:text-neon-blue transition-colors">
                <ShieldCheck size={18} />
              </div>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rishika Shrivastava" 
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue/50 outline-none text-sm font-bold placeholder:text-slate-700 transition-all italic tracking-wide text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Neural Identity (Email)</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center text-slate-500 group-focus-within:text-neon-blue transition-colors">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="citizen@neuriverse.ai" 
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue/50 outline-none text-sm font-bold placeholder:text-slate-700 transition-all italic tracking-wide text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Access Key</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center text-slate-500 group-focus-within:text-neon-purple transition-colors">
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/5 rounded-2xl focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50 outline-none text-sm font-bold placeholder:text-slate-700 transition-all italic tracking-wide text-white"
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-2">
            <label className="flex items-center gap-2 cursor-pointer group">
               <div className="w-5 h-5 rounded-md border-2 border-white/10 flex items-center justify-center group-hover:border-neon-blue transition-colors">
                  <div className="w-2.5 h-2.5 bg-neon-blue rounded-[2px] opacity-0 group-hover:opacity-40" />
               </div>
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Persistent Link</span>
            </label>
            <button type="button" className="text-[10px] font-bold text-neon-blue uppercase tracking-widest hover:underline">Lost Access Key?</button>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-slate-950 font-black py-4 rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-neon-blue/20 uppercase tracking-[0.3em] text-xs italic flex items-center justify-center gap-3"
          >
            {isLoading ? (
              <Activity className="animate-spin" size={20} />
            ) : (
              <>
                Initialize Link <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <footer className="mt-10 text-center">
          <button className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors">
            <Fingerprint size={20} className="text-neon-purple" />
            <span className="text-[10px] font-black uppercase tracking-widest">Biometric Bypass</span>
          </button>
          
          <div className="mt-8 pt-8 border-t border-white/5">
            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
              Secured by <span className="text-neon-blue italic">GuardianGrid v4.2</span>
            </p>
          </div>
        </footer>
      </motion.div>

      {/* Decorative Warning */}
      <div className="absolute bottom-8 left-8 flex items-center gap-3 opacity-30">
        <ShieldCheck size={20} className="text-neon-blue" />
        <span className="text-[9px] font-black text-white uppercase tracking-[0.5em] italic">Authorized Personnel Only</span>
      </div>
    </div>
  );
}

import { Activity } from 'lucide-react';

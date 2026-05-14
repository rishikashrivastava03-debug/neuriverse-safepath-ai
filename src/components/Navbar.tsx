import { Bell, MapPin, Zap, Shield, LogOut } from 'lucide-react';

interface NavbarProps {
  name: string;
  onLogout: () => void;
}

export default function Navbar({ name, onLogout }: NavbarProps) {
  return (
    <nav className="h-24 bg-slate-950/20 backdrop-blur-3xl border-b border-white/5 flex items-center justify-between px-10 sticky top-0 z-40">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-3">
           <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.8)] animate-pulse" />
           <p className="text-[10px] font-black tracking-[0.4em] text-slate-500 uppercase italic">Neural Link: Online</p>
        </div>
        
        <div className="hidden lg:flex items-center gap-2 bg-white/5 px-5 py-2.5 rounded-2xl border border-white/5">
           <MapPin size={14} className="text-neon-blue" />
           <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 italic">Region: South Mumbai • Maharashtra</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-4 px-5 py-2.5 bg-white/[0.03] border border-white/5 rounded-2xl">
           <Zap size={16} className="text-amber-400" />
           <div className="text-right">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Compute Availability</p>
              <p className="text-[10px] font-black text-white italic">Node v4.2 Stable</p>
           </div>
        </div>

        <button className="relative p-3.5 bg-white/[0.02] border border-white/5 text-slate-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all">
          <Bell size={20} />
          <span className="absolute top-3 right-3 w-2 h-2 bg-neon-purple rounded-full shadow-[0_0_10px_rgba(180,0,255,0.7)]" />
        </button>
        
        <div className="h-10 w-[1px] bg-white/5 mx-2" />
        
        <div className="flex items-center gap-4 group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-white uppercase italic tracking-tighter">{name}</p>
            <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-500 font-bold uppercase tracking-widest italic">
              <Shield size={10} />
              Identity Confirmed
            </div>
          </div>
          <div className="relative">
             <div className="absolute -inset-1 bg-gradient-to-br from-neon-blue to-neon-purple rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
             <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-neon-blue font-black italic relative z-10 shadow-xl group-hover:bg-rose-500/10 group-hover:text-rose-500 transition-all cursor-pointer" onClick={onLogout}>
                <LogOut size={18} className="group-hover:scale-110 transition-transform" />
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

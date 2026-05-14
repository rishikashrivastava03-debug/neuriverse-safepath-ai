import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  MapPin, 
  TrendingUp, 
  Bell, 
  Map as MapIcon, 
  Activity,
  Zap,
  PhoneCall,
  UserCheck,
  BrainCircuit
} from 'lucide-react';

const stats = [
  { label: 'AI Safety Index', value: '98.4', unit: '%', icon: ShieldCheck, color: 'text-neon-blue', bg: 'bg-neon-blue/10' },
  { label: 'Active Guardians', value: '5', unit: '', icon: UserCheck, color: 'text-neon-purple', bg: 'bg-neon-purple/10' },
  { label: 'Risks Prevented', value: '142', unit: '', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { label: 'Nearby Police', value: '3', unit: '', icon: PhoneCall, color: 'text-rose-400', bg: 'bg-rose-400/10' },
];

export default function Dashboard() {
  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic flex items-center gap-3">
             <span className="text-neon-blue">AI</span> Intelligence CommCenter
          </h2>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            System Status: Nominal • Location: Mumbai Central, India
          </p>
        </div>
        <div className="flex gap-3">
          <button className="glass-card px-6 py-2.5 rounded-xl text-sm font-bold uppercase tracking-widest hover:border-neon-blue/50 transition-all">
            Refresh Data
          </button>
          <button className="bg-neon-blue text-slate-950 px-6 py-2.5 rounded-xl text-sm font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_20px_rgba(0,242,255,0.3)]">
            Go Live
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:bg-neon-blue/10 transition-colors" />
            <div className={`${stat.bg} ${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
              <stat.icon size={28} />
            </div>
            <p className="text-slate-500 text-xs font-black uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-baseline gap-1 mt-1">
              <p className="text-3xl font-black text-white">{stat.value}</p>
              <span className="text-slate-500 font-bold text-sm">{stat.unit}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="glass-card rounded-[2.5rem] overflow-hidden">
            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <Activity size={20} className="text-neon-blue" />
                <h3 className="font-black text-lg uppercase tracking-tighter italic">Live Neural Path Stream</h3>
              </div>
              <div className="flex gap-2">
                <span className="bg-neon-blue/10 text-neon-blue text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border border-neon-blue/20">Active</span>
              </div>
            </div>
            <div className="p-8 space-y-6">
              {[
                { from: 'Bandra West', to: 'Andheri East', time: '10:45 PM', status: 'Secured', score: '98%', agent: 'Neuri-V1' },
                { from: 'Colaba Causeway', to: 'Lower Parel', time: '09:12 PM', status: 'Secured', score: '94%', agent: 'Neuri-V1' },
                { from: 'Marine Drive', to: 'Worli', time: '07:45 PM', status: 'Secured', score: '100%', agent: 'Neuri-V2' },
              ].map((trip, i) => (
                <div key={i} className="flex items-center gap-6 p-4 rounded-2xl border border-transparent hover:border-white/5 hover:bg-white/[0.02] transition-all group">
                  <div className="relative">
                     <div className="absolute inset-0 bg-neon-blue/20 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                     <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-neon-blue relative z-10 transition-transform group-hover:scale-110">
                        <MapIcon size={24} />
                     </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-white text-base tracking-tight truncate uppercase italic">{trip.from} <span className="text-neon-blue opacity-50 px-2">→</span> {trip.to}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">Processed: {trip.time} • Agent: {trip.agent}</p>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <p className="text-emerald-400 font-black text-lg italic">{trip.score}</p>
                    <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest">{trip.status.toUpperCase()}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="glass-card p-8 rounded-[2rem] border-l-4 border-l-neon-purple shadow-[0_0_30px_rgba(188,19,254,0.05)]">
               <h3 className="font-black text-lg uppercase tracking-tighter italic mb-4">Neural Warning</h3>
               <p className="text-slate-400 text-sm leading-relaxed">
                 AI detected low street-light density on <span className="text-neon-purple font-bold">Link Road, Malad</span>. System suggests taking the <span className="text-neon-blue font-bold">Western Express Highway</span> route for 98% safety confidence.
               </p>
               <button className="mt-6 text-neon-purple text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all">
                 Review Risk Data <TrendingUp size={12} />
               </button>
             </div>
             <div className="glass-card p-8 rounded-[2rem] border-l-4 border-l-neon-blue shadow-[0_0_30px_rgba(0,242,255,0.05)]">
               <h3 className="font-black text-lg uppercase tracking-tighter italic mb-4">Police Proximity</h3>
               <p className="text-slate-400 text-sm leading-relaxed">
                 <span className="text-neon-blue font-bold">3 Patrol Vehicles</span> active within 2km radius of your current geofence. Response time currently estimated at <span className="text-neon-blue font-bold">180 seconds</span>.
               </p>
               <button className="mt-6 text-neon-blue text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all">
                 View Patrol Map <MapIcon size={12} />
               </button>
             </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="glass-card rounded-[2.5rem] p-8 border-t-2 border-t-neon-blue/20">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-black text-xl uppercase tracking-tighter italic">Live Intel</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Community Grid</p>
              </div>
              <div className="w-3 h-3 bg-neon-blue rounded-full animate-ping glow-blue" />
            </div>
            <div className="space-y-6">
              {[
                { title: 'Poor Lighting', loc: 'Dadar Station North', time: '4m', color: 'text-rose-400', icon: Bell },
                { title: 'Police Block', loc: 'Worli Sea-Face', time: '12m', color: 'text-neon-blue', icon: ShieldCheck },
                { title: 'High Crowd', loc: 'Sarojini Nagar, Delhi', time: '20m', color: 'text-amber-400', icon: Activity },
              ].map((alert, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer hover:translate-x-2 transition-transform">
                  <div className={`shrink-0 w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${alert.color}`}>
                    <alert.icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-black text-white uppercase tracking-tight italic">{alert.title}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">@{alert.loc} • {alert.time} ago</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 bg-white/5 border border-white/10 text-white font-black text-[10px] uppercase tracking-[0.3em] py-4 rounded-2xl hover:bg-white hover:text-slate-950 transition-all">
              Broadcast Intelligence
            </button>
          </section>

          <section className="bg-gradient-to-br from-neon-purple/20 to-neon-blue/20 glass-card rounded-[2.5rem] p-8 relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform">
                 <BrainCircuit size={28} />
              </div>
              <h3 className="font-black text-2xl mb-2 tracking-tighter italic uppercase text-white">Risk Profile Audit</h3>
              <p className="text-slate-200 text-sm mb-8 leading-relaxed opacity-80">Generate a comprehensive AI security audit for your frequent transit patterns.</p>
              <button className="w-full bg-neon-blue text-slate-950 font-black py-4 rounded-2xl shadow-xl hover:bg-white transition-all uppercase tracking-[0.2em] text-xs">
                Initiate Neural Scan
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

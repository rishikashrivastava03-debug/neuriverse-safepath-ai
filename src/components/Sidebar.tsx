import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  Map, 
  MapPinned, 
  ShieldAlert, 
  BrainCircuit, 
  Users, 
  Settings,
  Cpu,
  ChevronRight
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: MapPinned, label: 'Safe Routes', path: '/map' },
  { icon: Map, label: 'Live Tracking', path: '/tracking' },
  { icon: BrainCircuit, label: 'AI Risk Analysis', path: '/analysis' },
  { icon: ShieldAlert, label: 'SOS Emergency', path: '/sos' },
  { icon: Users, label: 'Community', path: '/community' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

interface SidebarProps {
  name: string;
}

export default function Sidebar({ name }: SidebarProps) {
  const location = useLocation();
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

  return (
    <aside className="w-72 bg-slate-950 text-white h-screen fixed left-0 top-0 border-r border-slate-800/50 flex flex-col z-50 overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="p-8 relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-neon-blue to-neon-purple rounded-xl flex items-center justify-center glow-blue">
            <Cpu size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter leading-none italic">
              NEURIVERSE
            </h1>
            <p className="text-[10px] font-bold text-neon-blue tracking-[0.2em] uppercase mt-1">
              SafePath AI
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2 relative">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center justify-between p-3.5 rounded-xl transition-all duration-300 group ${
                  isActive 
                    ? 'bg-white/5 text-neon-blue border border-neon-blue/20 shadow-[0_0_20px_rgba(0,242,255,0.05)]' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} className={isActive ? 'text-neon-blue' : 'group-hover:text-neon-blue transition-colors'} />
                  <span className="font-semibold text-sm uppercase tracking-wide tracking-[0.05em]">
                    {item.label}
                  </span>
                </div>
                {isActive && <ChevronRight size={16} className="text-neon-blue" />}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 mt-auto">
        <div className="glass-card p-4 rounded-2xl flex items-center gap-4 group cursor-pointer hover:border-neon-purple/30 transition-all">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="w-12 h-12 rounded-full border-2 border-neon-purple/30 flex items-center justify-center bg-slate-900 font-black text-neon-purple relative z-10 transition-transform group-hover:scale-110">
              {initials}
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold truncate group-hover:text-neon-blue transition-colors">{name}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_5px_rgba(16,185,129,0.5)]" />
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">AI Secured</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

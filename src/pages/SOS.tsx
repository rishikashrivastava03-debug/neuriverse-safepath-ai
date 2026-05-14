import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  Phone, 
  MapPin, 
  HeartPulse, 
  Flame,
  Radio,
  Activity,
  ArrowUpRight,
  Navigation,
  Clock,
  Shield,
  Search,
  MessageSquare,
  AlertTriangle,
  VolumeX,
  Smartphone,
  Star,
  BrainCircuit,
  PhoneCall,
  Loader2,
  X
} from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { getContacts, DEFAULT_EMERGENCY_SERVICES } from '../lib/storage';
import { EmergencyContact, SafePlace } from '../types';

export default function SOS() {
  const [isAlerting, setIsAlerting] = useState(false);
  const [alertStatus, setAlertStatus] = useState<'idle' | 'countdown' | 'escalating' | 'broadcast'>('idle');
  const [timer, setTimer] = useState(5);
  const [escalationIndex, setEscalationIndex] = useState(0);
  const [isSilentMode, setIsSilentMode] = useState(false);
  const [isShakeTrigger, setIsShakeTrigger] = useState(true);
  const [callingPlace, setCallingPlace] = useState<SafePlace | null>(null);

  const customContacts = useMemo(() => getContacts(), []);
  const allContacts = useMemo(() => {
    const combined = [...customContacts, ...DEFAULT_EMERGENCY_SERVICES];
    return combined.sort((a, b) => a.priority - b.priority);
  }, [customContacts]);

  const safePlaces: SafePlace[] = [
    { id: '1', name: 'Colaba Police HQ', type: 'police', address: 'MG Road, Colaba', distance: '450m', isOpen: true, rating: 4.9, phone: '022-22852323', aiConfidence: 98, eta: '2 mins' },
    { id: '2', name: 'St. George Hospital', type: 'hospital', address: 'Fort, Mumbai', distance: '1.2km', isOpen: true, rating: 4.7, phone: '102', aiConfidence: 94, eta: '6 mins' },
    { id: '3', name: 'CST Metro Station', type: 'metro', address: 'CST, Mumbai', distance: '850m', isOpen: true, rating: 4.5, phone: '022-22620173', aiConfidence: 89, eta: '4 mins' },
    { id: '4', name: 'NGO: Shakti Women Help', type: 'ngo', address: 'Marine Lines', distance: '2.1km', isOpen: true, rating: 4.8, phone: '181', aiConfidence: 96, eta: '10 mins' },
  ];

  const aiRecommendedPlace = useMemo(() => {
    return safePlaces.reduce((prev, current) => (prev.aiConfidence > current.aiConfidence) ? prev : current);
  }, []);

  useEffect(() => {
    let interval: any;
    if (alertStatus === 'countdown' && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else if (timer === 0 && alertStatus === 'countdown') {
      setAlertStatus('escalating');
    }
    return () => clearInterval(interval);
  }, [alertStatus, timer]);

  useEffect(() => {
    let timeout: any;
    if (alertStatus === 'escalating' && escalationIndex < allContacts.length) {
      timeout = setTimeout(() => {
        setEscalationIndex(prev => prev + 1);
        if (escalationIndex === allContacts.length - 1) {
          setAlertStatus('broadcast');
        }
      }, 3000);
    }
    return () => clearTimeout(timeout);
  }, [alertStatus, escalationIndex, allContacts]);

  const triggerSOS = () => {
    setAlertStatus('countdown');
    setIsAlerting(true);
    setTimer(5);
  };

  const cancelSOS = () => {
    setIsAlerting(false);
    setAlertStatus('idle');
    setTimer(5);
    setEscalationIndex(0);
  };

  const handleCall = (place: SafePlace) => {
    setCallingPlace(place);
    // Simulate connection
    setTimeout(() => {
      // Potentially add more simulated logic here
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 pb-20">
      {/* Calling Simulation Modal */}
      <AnimatePresence>
        {callingPlace && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-slate-950/90 backdrop-blur-3xl flex items-center justify-center p-6"
          >
            <div className="w-full max-w-sm glass-card p-10 rounded-[3rem] text-center space-y-8 border-neon-blue/20">
               <div className="relative mx-auto w-24 h-24">
                  <div className="absolute inset-0 bg-neon-blue rounded-full blur-2xl opacity-20 animate-pulse" />
                  <div className="w-full h-full rounded-full bg-slate-900 border-2 border-neon-blue flex items-center justify-center relative z-10">
                     <PhoneCall size={40} className="text-neon-blue animate-bounce" />
                  </div>
               </div>
               <div className="space-y-2">
                  <p className="text-xs font-black text-neon-blue uppercase tracking-[0.3em] italic">Connecting Emergency Link...</p>
                  <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">{callingPlace.name}</h3>
               </div>
               <div className="py-4 px-6 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between">
                  <div className="text-left">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Operator</p>
                     <p className="text-sm font-black text-emerald-500 italic">ON STANDBY</p>
                  </div>
                  <Loader2 size={24} className="text-neon-blue animate-spin" />
               </div>
               <button 
                onClick={() => setCallingPlace(null)}
                className="w-full py-4 bg-rose-500 text-white font-black rounded-2xl uppercase tracking-widest italic flex items-center justify-center gap-2"
               >
                  <X size={18} /> End Tactical Link
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Overlay */}
      <AnimatePresence>
        {isAlerting && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-[100] backdrop-blur-xl flex items-center justify-center p-8 ${
              isSilentMode ? 'bg-slate-950/90' : 'bg-rose-950/80 shadow-[inset_0_0_200px_rgba(244,63,94,0.4)]'
            }`}
          >
            {!isSilentMode && (
               <div className="absolute inset-0 bg-rose-600/10 animate-pulse pointer-events-none" />
            )}
            
            <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div className="text-center lg:text-left space-y-10">
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-4"
                  >
                    <h2 className="text-6xl font-black text-white italic uppercase tracking-tighter">
                      {alertStatus === 'countdown' ? 'Arming System' : 
                       alertStatus === 'escalating' ? 'Tactical Escalation' : 
                       'Neural Broadcast Active'}
                    </h2>
                    <p className="text-rose-500 font-bold uppercase tracking-[0.4em] text-xs">
                      {alertStatus === 'countdown' ? `Critical Action in ${timer}s` : 
                       alertStatus === 'escalating' ? `Calling Priority ${allContacts[escalationIndex]?.priority} Guardian...` : 
                       'Satellite Uplink Stable • All Nodes Notified'}
                    </p>
                  </motion.div>

                  {alertStatus === 'countdown' ? (
                    <div className="w-48 h-48 rounded-full border-[16px] border-rose-500 flex items-center justify-center mx-auto lg:mx-0 bg-rose-500/20 shadow-[0_0_80px_rgba(244,63,94,0.4)]">
                        <span className="text-8xl font-black text-white italic">{timer}</span>
                    </div>
                  ) : (
                    <div className="space-y-6">
                        <div className="flex flex-col lg:flex-row items-center gap-6">
                          <div className="relative">
                              <div className="absolute inset-0 bg-neon-blue rounded-full blur-2xl opacity-20 animate-pulse" />
                              <div className="w-24 h-24 rounded-full bg-slate-900 border-2 border-neon-blue flex items-center justify-center relative z-10">
                                <Phone size={32} className="text-neon-blue animate-bounce" />
                              </div>
                          </div>
                          <div className="space-y-2 text-center lg:text-left">
                              <p className="text-2xl font-black text-white italic uppercase tracking-tight">
                                {allContacts[escalationIndex]?.name || 'Finalizing...'}
                              </p>
                              <p className="text-xs text-slate-500 font-bold uppercase tracking-widest italic">
                                {allContacts[escalationIndex]?.relation || 'All Services Pinged'}
                              </p>
                          </div>
                        </div>
                        
                        <div className="glass-card p-6 rounded-3xl bg-white/5 border-white/10 text-left">
                          <div className="flex items-center justify-between mb-4">
                             <div className="flex items-center gap-3">
                                <Radio size={16} className="text-rose-500 animate-bounce" />
                                <span className="text-[10px] font-black text-white uppercase tracking-widest italic">Live Telemetry Packet</span>
                             </div>
                             <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">E2E Tactical Encrypted</span>
                          </div>
                          <div className="space-y-2 font-mono text-[10px] text-slate-400">
                             <div className="flex justify-between"><span>COORDS</span> <span className="text-white">18.922° N, 72.833° E</span></div>
                             <div className="flex justify-between"><span>HEADING</span> <span className="text-white">North East • 4.2 km/h</span></div>
                             <div className="flex justify-between"><span>BATTERY</span> <span className="text-emerald-500 italic">94% SECURE</span></div>
                          </div>
                        </div>
                    </div>
                  )}

                  <div className="pt-8">
                     <button 
                       onClick={cancelSOS}
                       className="w-full lg:w-auto px-12 py-5 bg-white text-slate-950 font-black rounded-2xl uppercase tracking-[0.4em] italic text-xs hover:scale-105 active:scale-95 transition-all shadow-2xl"
                     >
                       Abort Emergency Link
                     </button>
                  </div>
               </div>

               {/* Right Side Support Panel (Active when SOS is live) */}
               <motion.div 
                 initial={{ x: 50, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 className="space-y-6"
               >
                  <div className="glass-card p-8 rounded-[3rem] border-emerald-500/20 bg-emerald-500/5">
                     <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                           <BrainCircuit size={28} />
                        </div>
                        <div>
                           <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest italic">AI Core Suggestion</p>
                           <h3 className="font-black text-white uppercase italic tracking-tighter">Immediate Safe Extraction</h3>
                        </div>
                     </div>

                     <div className="p-6 bg-slate-950/50 rounded-3xl border border-emerald-500/20 space-y-4">
                        <div className="flex justify-between items-start">
                           <div>
                              <h4 className="font-black text-white text-sm uppercase italic tracking-tight">{aiRecommendedPlace.name}</h4>
                              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">{aiRecommendedPlace.address}</p>
                           </div>
                           <div className="text-right">
                              <span className="text-emerald-500 font-black text-lg italic">{aiRecommendedPlace.aiConfidence}%</span>
                              <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest">Conf Score</p>
                           </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                           <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3">
                              <Navigation size={14} className="text-emerald-500" />
                              <span className="text-[10px] font-black text-white uppercase tracking-widest">{aiRecommendedPlace.eta}</span>
                           </div>
                           <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-3">
                              <Shield size={14} className="text-emerald-500" />
                              <span className="text-[10px] font-black text-white uppercase tracking-widest">P1 Zone</span>
                           </div>
                        </div>
                        <button 
                          onClick={() => handleCall(aiRecommendedPlace)}
                          className="w-full py-3 bg-emerald-500 text-slate-950 font-black rounded-xl uppercase tracking-widest text-[10px] italic flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
                        >
                           <Phone size={14} /> Tactical Hotline
                        </button>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     {safePlaces.filter(p => p.id !== aiRecommendedPlace.id).map(place => (
                        <div key={place.id} className="glass-card p-5 rounded-[2rem] border-white/5 hover:bg-white/5 cursor-pointer group">
                           <div className="flex justify-between items-start mb-3">
                              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{place.type}</span>
                              <div className="flex items-center gap-1">
                                 <Star size={10} className="fill-emerald-500 text-emerald-500" />
                                 <span className="text-[10px] font-black text-white">{place.rating}</span>
                              </div>
                           </div>
                           <h4 className="font-black text-white text-[12px] uppercase italic tracking-tight mb-2 truncate">{place.name}</h4>
                           <div className="flex justify-between items-center text-[9px] font-black text-slate-500 uppercase tracking-widest">
                              <span>{place.distance}</span>
                              <button onClick={() => handleCall(place)} className="text-emerald-500 group-hover:underline">Call Now</button>
                           </div>
                        </div>
                     ))}
                  </div>
               </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: SOS Trigger & Status */}
        <div className="lg:col-span-5 space-y-6">
          <section className="glass-card p-10 rounded-[3.5rem] relative overflow-hidden flex flex-col items-center border-rose-500/10">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <ShieldAlert size={120} className="text-rose-500" />
            </div>

            <header className="mb-12 text-center relative z-10 w-full">
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase italic">
                Neural <span className="text-rose-500">SOS</span>
              </h2>
              <p className="text-slate-500 mt-2 text-[9px] font-black uppercase tracking-[0.4em]">GuardianPath Subsystem v4.2</p>
            </header>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              onClick={triggerSOS}
              className="w-72 h-72 rounded-full border-[16px] bg-rose-500 border-rose-700/30 flex flex-col items-center justify-center gap-3 relative group shadow-[0_0_100px_rgba(244,63,94,0.25)] hover:shadow-[0_0_120px_rgba(244,63,94,0.4)] transition-all"
            >
              <div className="absolute inset-0 rounded-full bg-rose-400 animate-ping opacity-10 group-hover:opacity-20" />
              <ShieldAlert size={80} className="text-white group-hover:scale-110 transition-transform" />
              <span className="text-white font-black text-2xl tracking-[0.2em] uppercase italic">Trigger</span>
              <div className="absolute -bottom-4 bg-slate-950 text-white text-[8px] font-black px-4 py-1.5 rounded-full border border-rose-500/30 uppercase tracking-[0.2em] italic">Press for 2s</div>
            </motion.button>

            <div className="mt-16 w-full space-y-4">
              <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <VolumeX size={18} className="text-slate-500" />
                  <div>
                    <p className="text-[10px] font-black text-white uppercase tracking-widest italic">Silent SOS Mode</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Discreet emergency broadcast</p>
                  </div>
                </div>
                <div 
                  onClick={() => setIsSilentMode(!isSilentMode)}
                  className={`w-12 h-6 rounded-full relative cursor-pointer transition-all ${isSilentMode ? 'bg-neon-blue' : 'bg-slate-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isSilentMode ? 'left-7' : 'left-1'}`} />
                </div>
              </div>

              <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Smartphone size={18} className="text-slate-500" />
                  <div>
                    <p className="text-[10px] font-black text-white uppercase tracking-widest italic">Shake to Trigger</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Emergency gesture activation</p>
                  </div>
                </div>
                <div 
                  onClick={() => setIsShakeTrigger(!isShakeTrigger)}
                  className={`w-12 h-6 rounded-full relative cursor-pointer transition-all ${isShakeTrigger ? 'bg-neon-blue' : 'bg-slate-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isShakeTrigger ? 'left-7' : 'left-1'}`} />
                </div>
              </div>
            </div>
          </section>

          <section className="glass-card p-8 rounded-[2.5rem] border-neon-blue/20">
             <h3 className="font-black text-lg uppercase tracking-tighter italic mb-6 flex items-center gap-2">
                <Navigation size={20} className="text-neon-blue" />
                Live Network Status
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">GPS Accuracy</p>
                   <p className="text-sm font-black text-white italic">± 0.4m</p>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                   <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Signal Uplink</p>
                   <p className="text-sm font-black text-emerald-400 italic">Excellent</p>
                </div>
             </div>
          </section>
        </div>

        {/* Right Column: Contacts & Safe Places */}
        <div className="lg:col-span-7 space-y-8">
          {/* Emergency Contacts Section */}
          <section className="glass-card p-10 rounded-[3rem]">
            <header className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-black text-2xl uppercase tracking-tighter italic text-white leading-tight">Emergency Contacts</h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] mt-1 italic">Priority Escalation Sequence</p>
              </div>
              <button className="text-neon-blue text-xs font-black uppercase tracking-widest hover:border-b border-neon-blue transition-all">+ Manage</button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allContacts.map((contact, i) => (
                <div 
                  key={contact.id} 
                  className={`p-5 rounded-2xl border transition-all group flex items-center gap-4 cursor-pointer relative overflow-hidden h-24 ${
                    contact.priority === 1 
                      ? 'bg-rose-500/5 border-rose-500/20 hover:bg-rose-500/10' 
                      : 'glass-card border-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black transition-transform group-hover:scale-110 ${
                    contact.priority === 1 ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' : 'bg-slate-800 text-neon-blue border border-white/5'
                  }`}>
                    {contact.id === '112' ? <Shield size={20} /> : contact.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-white text-sm uppercase tracking-tight italic truncate group-hover:text-rose-400 transition-colors">{contact.name}</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                      {contact.relation} • <span className={contact.priority === 1 ? 'text-rose-500' : 'text-neon-blue'}>P{contact.priority}</span>
                    </p>
                  </div>
                  <div className="absolute top-2 right-2 flex gap-1">
                    <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* AI Recommended Safe Zone */}
          <section className="glass-card p-10 rounded-[3rem] border-emerald-500/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <BrainCircuit size={120} className="text-emerald-500" />
            </div>
            
            <header className="flex items-center justify-between mb-8 relative z-10">
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500">
                    <BrainCircuit size={24} />
                 </div>
                 <div>
                    <h3 className="font-black text-2xl uppercase tracking-tighter italic text-white leading-tight">AI Assisted Safe Zone</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] mt-1 italic">Real-time Safety Assessment Link</p>
                 </div>
              </div>
              <div className="text-right">
                 <span className="text-emerald-500 font-black text-3xl italic tracking-tighter">{aiRecommendedPlace.aiConfidence}%</span>
                 <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest">Safe-Score</p>
              </div>
            </header>

            <div className="p-8 bg-emerald-500/5 border border-emerald-500/20 rounded-[2.5rem] relative group hover:bg-emerald-500/10 transition-all">
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                  <div className="space-y-2">
                     <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-emerald-500 text-slate-950 text-[9px] font-black uppercase italic rounded">Top Rated</span>
                        <h4 className="font-black text-white text-xl uppercase italic tracking-tight">{aiRecommendedPlace.name}</h4>
                     </div>
                     <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{aiRecommendedPlace.address}</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <button 
                      onClick={() => handleCall(aiRecommendedPlace)}
                      className="px-6 py-3 bg-white text-slate-950 font-black rounded-xl uppercase tracking-widest text-[10px] italic flex items-center gap-2 hover:scale-105 transition-transform"
                     >
                        <PhoneCall size={14} /> Tactical Call
                     </button>
                     <button className="p-3 bg-emerald-500 text-slate-950 rounded-xl hover:scale-110 transition-transform">
                        <Navigation size={18} />
                     </button>
                  </div>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/5">
                     <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">ETA Walk</p>
                     <p className="text-sm font-black text-white italic">{aiRecommendedPlace.eta}</p>
                  </div>
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/5">
                     <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">Distance</p>
                     <p className="text-sm font-black text-white italic">{aiRecommendedPlace.distance}</p>
                  </div>
                  <div className="p-4 bg-slate-950/50 rounded-2xl border border-white/5">
                     <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">Trust Rating</p>
                     <div className="flex items-center gap-1">
                        <Star size={12} className="fill-emerald-500 text-emerald-500" />
                        <p className="text-sm font-black text-white italic">{aiRecommendedPlace.rating}/5</p>
                     </div>
                  </div>
                  <div className="p-4 bg-emerald-500/20 rounded-2xl border border-emerald-500/30">
                     <p className="text-[8px] font-black text-emerald-500 uppercase tracking-widest mb-1">Status</p>
                     <p className="text-sm font-black text-white italic">OPERATIONAL</p>
                  </div>
               </div>
            </div>
          </section>

          {/* Other Places Section */}
          <section className="glass-card p-10 rounded-[3rem]">
            <header className="flex items-center justify-between mb-8">
              <h3 className="font-black text-2xl uppercase tracking-tighter italic text-white leading-tight">Nearby Safety Nodes</h3>
              <Search size={18} className="text-slate-500" />
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {safePlaces.filter(p => p.id !== aiRecommendedPlace.id).map((place) => (
                <div key={place.id} className="glass-card p-6 rounded-2xl border-white/5 hover:border-neon-blue/30 transition-all flex justify-between items-start group">
                  <div className="space-y-4">
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className={`w-2 h-2 rounded-full ${place.isOpen ? 'bg-emerald-500' : 'bg-rose-500'} animate-pulse`} />
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{place.type}</span>
                       </div>
                       <h4 className="font-black text-white text-sm uppercase italic tracking-tight">{place.name}</h4>
                       <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest mt-1">{place.address}</p>
                    </div>
                    <div className="flex items-center gap-4">
                       <span className="flex items-center gap-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          <MapPin size={12} className="text-neon-blue" /> {place.distance}
                       </span>
                       <span className="flex items-center gap-1.5 text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                          <Star size={12} className="fill-emerald-500" /> {place.rating}
                       </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                     <button 
                      onClick={() => handleCall(place)}
                      className="p-3 bg-white/5 rounded-xl text-slate-500 group-hover:text-neon-blue group-hover:bg-neon-blue/10 transition-all"
                     >
                        <Phone size={18} />
                     </button>
                     <button className="p-3 bg-white/5 rounded-xl text-slate-500 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-all">
                        <ArrowUpRight size={18} />
                     </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Actions Footer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
             <button className="glass-card p-6 rounded-[2.5rem] border-amber-500/20 flex items-center gap-4 group hover:bg-amber-500/5 transition-all text-left">
                <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-400 group-hover:scale-110 transition-transform">
                   <AlertTriangle size={24} />
                </div>
                <div>
                   <h4 className="font-black text-white uppercase italic tracking-tighter">Report Harassment</h4>
                   <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Direct link to 1091 Women Helpline</p>
                </div>
             </button>
             <button className="glass-card p-6 rounded-[2.5rem] border-neon-blue/20 flex items-center gap-4 group hover:bg-neon-blue/5 transition-all text-left">
                <div className="p-3 bg-neon-blue/10 rounded-2xl text-neon-blue group-hover:scale-110 transition-transform">
                   <MessageSquare size={24} />
                </div>
                <div>
                   <h4 className="font-black text-white uppercase italic tracking-tighter">Silent Messaging</h4>
                   <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Pre-set tactical notifications</p>
                </div>
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

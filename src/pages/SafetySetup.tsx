import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Plus, Trash2, Users, ArrowRight, Phone, Heart } from 'lucide-react';
import { saveContacts, setSetupComplete } from '../lib/storage';
import { EmergencyContact } from '../types';

interface SafetySetupProps {
  onComplete: () => void;
}

export default function SafetySetup({ onComplete }: SafetySetupProps) {
  const [contacts, setContacts] = useState<Partial<EmergencyContact>[]>([
    { id: crypto.randomUUID(), name: '', relation: 'Primary', phone: '', priority: 1 },
  ]);

  const addContact = () => {
    setContacts([...contacts, { id: crypto.randomUUID(), name: '', relation: '', phone: '', priority: 2 }]);
  };

  const removeContact = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const updateContact = (id: string, field: string, value: any) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validContacts = contacts.filter(c => c.name && c.phone) as EmergencyContact[];
    saveContacts(validContacts);
    setSetupComplete(true);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-[#07080a] flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-2xl p-10 rounded-[3rem] relative z-10 border-white/5"
      >
        <header className="mb-10 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-2xl mb-6">
            <Shield size={32} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">
            Emergency <span className="text-emerald-500">Core</span> Setup
          </h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.4em] mt-3">
            Initialize your trusted circle • Priority Alpha
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {contacts.map((contact, index) => (
              <motion.div 
                key={contact.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-6 bg-white/[0.03] border border-white/5 rounded-3xl space-y-4 relative group"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest italic">
                    Contact #{index + 1}
                  </span>
                  {contacts.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeContact(contact.id!)}
                      className="text-slate-600 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Arjun Shrivastava"
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:ring-1 focus:ring-emerald-500/50"
                      value={contact.name}
                      onChange={(e) => updateContact(contact.id!, 'name', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Relationship</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Brother"
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:ring-1 focus:ring-emerald-500/50"
                      value={contact.relation}
                      onChange={(e) => updateContact(contact.id!, 'relation', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={14} />
                      <input 
                        type="tel" 
                        required
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-white/5 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-sm font-bold text-white outline-none focus:ring-1 focus:ring-emerald-500/50"
                        value={contact.phone}
                        onChange={(e) => updateContact(contact.id!, 'phone', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Priority Level</label>
                    <select 
                      className="w-full bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-white outline-none focus:ring-1 focus:ring-emerald-500/50 appearance-none"
                      value={contact.priority}
                      onChange={(e) => updateContact(contact.id!, 'priority', parseInt(e.target.value))}
                    >
                      <option value={1} className="bg-slate-900">Priority 1 (Highest)</option>
                      <option value={2} className="bg-slate-900">Priority 2 (Medium)</option>
                      <option value={3} className="bg-slate-900">Priority 3 (Backup)</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <button 
            type="button" 
            onClick={addContact}
            className="w-full py-4 border-2 border-dashed border-white/10 rounded-3xl text-slate-500 text-[10px] font-black uppercase tracking-widest hover:border-emerald-500/30 hover:text-emerald-500 transition-all flex items-center justify-center gap-2"
          >
            <Plus size={16} /> Add Another Guardian
          </button>

          <footer className="pt-6 border-t border-white/5 flex gap-4">
             <div className="flex-1 p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex items-start gap-3">
                <Heart size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-[9px] text-slate-400 font-bold leading-relaxed uppercase tracking-wider">
                  These contacts will be notified instantly if SOS is triggered. Ensure numbers are reachable.
                </p>
             </div>
             <button 
              type="submit"
              className="px-10 bg-emerald-500 text-slate-950 font-black rounded-2xl uppercase tracking-[0.2em] italic text-xs hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
             >
                Confirm Setup <ArrowRight size={16} />
             </button>
          </footer>
        </form>
      </motion.div>
    </div>
  );
}

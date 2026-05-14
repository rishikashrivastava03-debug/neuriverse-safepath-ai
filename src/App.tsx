import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import NavigationMap from './pages/NavigationMap';
import SOS from './pages/SOS';
import Settings from './pages/Settings';
import AIRiskAnalysis from './pages/AIRiskAnalysis';
import LiveTracking from './pages/LiveTracking';
import Login from './pages/Login';
import SafetySetup from './pages/SafetySetup';
import { isSetupComplete, saveUserName, getUserName } from './lib/storage';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('nv_user_name'));
  const [setupComplete, setSetupComplete] = useState(isSetupComplete());
  const [userName, setUserName] = useState(getUserName());

  const handleLogin = (name: string) => {
    saveUserName(name);
    setUserName(name);
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  if (!setupComplete) {
    return <SafetySetup onComplete={() => setSetupComplete(true)} />;
  }

  return (
    <Router>
      <div className="flex min-h-screen bg-[#07080a] text-slate-100 font-sans selection:bg-neon-blue/30 selection:text-neon-blue">
        <Sidebar name={userName} />
        <main className="flex-1 ml-72 flex flex-col relative min-w-0">
          <Navbar name={userName} onLogout={() => setIsAuthenticated(false)} />
          <div className="p-8 flex-1 overflow-auto custom-scrollbar">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/map" element={<NavigationMap />} />
              <Route path="/tracking" element={<LiveTracking name={userName} />} />
              <Route path="/analysis" element={<AIRiskAnalysis />} />
              <Route path="/sos" element={<SOS />} />
              <Route path="/settings" element={<Settings onNameChange={setUserName} />} />
              <Route path="/community" element={<Dashboard />} /> {/* Placeholder */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
          
          <footer className="px-8 py-4 border-t border-white/5 text-[9px] text-slate-600 uppercase tracking-[0.4em] font-black bg-slate-950/50 backdrop-blur-md z-30 flex justify-between items-center italic">
            <span>NeuriVerse Neural Engine v4.2.0 • Grid: South Asia</span>
            <span className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
               Neural Link Stable
            </span>
          </footer>
        </main>
      </div>
    </Router>
  );
}


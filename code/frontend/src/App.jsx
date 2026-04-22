import React, { useState } from 'react';
import { Lock, Shield, Fingerprint, Eye, Key, Cpu, Terminal, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [locked, setLocked] = useState(true);
  const [authenticating, setAuthenticating] = useState(false);

  const handleAuth = async () => {
    setAuthenticating(true);
    await new Promise(r => setTimeout(r, 2000));
    setLocked(false);
    setAuthenticating(false);
  };

  return (
    <div className="min-h-screen bg-[#020202] text-emerald-500 font-mono flex flex-col p-8 selection:bg-emerald-500/20">
      <header className="flex justify-between items-center mb-12 max-w-6xl mx-auto w-full border-b border-emerald-500/10 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded border border-emerald-500/20">
            <Lock size={24} />
          </div>
          <h1 className="text-xl font-black tracking-tighter">BITVAULT <span className="text-white">v2.0</span></h1>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
          <span className="flex items-center gap-1 text-emerald-900"><div className="w-1.5 h-1.5 bg-emerald-900 rounded-full"></div> Mainframe</span>
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> Node: Secure</span>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full">
        <AnimatePresence mode='wait'>
          {locked ? (
            <motion.div 
              key="login"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card p-12 flex flex-col items-center gap-8 border-emerald-500/20 bg-emerald-500/2 max-w-md w-full"
            >
              <div className="relative">
                <Fingerprint size={80} className={authenticating ? "text-emerald-300 animate-pulse" : "text-emerald-900"} />
                {authenticating && (
                  <motion.div 
                    initial={{ top: 0 }}
                    animate={{ top: '100%' }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute inset-x-0 h-0.5 bg-emerald-400 shadow-[0_0_10px_#10b981]"
                  ></motion.div>
                )}
              </div>
              <div className="text-center">
                <h2 className="text-lg font-bold text-white mb-2">Biometric Lock</h2>
                <p className="text-[10px] text-emerald-900 uppercase tracking-widest">Awaiting Identity Verification</p>
              </div>
              <button 
                onClick={handleAuth}
                disabled={authenticating}
                className="w-full py-4 border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-400 font-bold transition flex items-center justify-center gap-2"
              >
                {authenticating ? "SCANNING..." : "INITIALIZE SCAN"}
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="vault"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full flex flex-col gap-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Passkeys', count: 42, icon: <Key size={20} /> },
                  { label: 'Encrypted Files', count: 12, icon: <Shield size={20} /> },
                  { label: 'Active Sessions', count: 3, icon: <Activity size={20} /> },
                ].map((item, i) => (
                  <div key={i} className="glass-card p-6 border-emerald-500/10 bg-emerald-500/2">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-emerald-500/5 rounded">{item.icon}</div>
                      <span className="text-2xl font-bold text-white">{item.count}</span>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-emerald-900 tracking-widest">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="glass-card flex-1 p-8 border-emerald-500/10 bg-emerald-500/2 min-h-[400px]">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <Terminal size={18} className="text-emerald-500" /> SECURE_VAULT_RECORDS
                  </h3>
                  <button className="text-[10px] font-bold border border-emerald-500/20 px-4 py-2 hover:bg-emerald-500/10 transition">+ NEW ENTRY</button>
                </div>
                <div className="space-y-4">
                  {[
                    { service: 'GitHub Mainframe', user: 'vitarn_vidya', last: '2 mins ago' },
                    { service: 'AWS Production', user: 'root_hq', last: '1 hour ago' },
                    { service: 'Supabase DB', user: 'nidhi_admin', last: 'Yesterday' },
                  ].map((entry, i) => (
                    <div key={i} className="p-4 border border-emerald-500/5 flex items-center justify-between group hover:bg-emerald-500/5 transition cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                        <div>
                          <p className="text-sm font-bold text-white">{entry.service}</p>
                          <p className="text-[10px] text-emerald-900">{entry.user}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <span className="text-[10px] text-emerald-900 font-bold uppercase">{entry.last}</span>
                        <Eye size={16} className="text-emerald-900 group-hover:text-emerald-500" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto pt-8 flex justify-between items-center text-[8px] font-bold text-emerald-900 uppercase tracking-widest max-w-6xl mx-auto w-full">
        <div className="flex gap-8">
          <span className="flex items-center gap-2"><Shield size={12} /> Zero-Knowledge Proof Active</span>
          <span className="flex items-center gap-2"><Cpu size={12} /> Hardware Security Module: Engaged</span>
        </div>
        <div className="flex items-center gap-2">
          <AlertCircle size={12} /> Unauthorized Access will be logged
        </div>
      </footer>
    </div>
  );
}

function Activity({ size }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>; }

export default App;

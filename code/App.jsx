import React, { useState } from 'react';
import { Heart, Moon, Sun, Coffee, MessageCircle, Activity, Sparkles, Wind } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [mood, setMood] = useState("Neutral");
  const [message, setMessage] = useState("Hello, I'm your TheraPet. How are you feeling today?");

  const handleMood = (m) => {
    setMood(m);
    if (m === "Anxious") setMessage("Take a deep breath with me. In... and out.");
    else if (m === "Lonely") setMessage("I'm here for you. You're not alone.");
    else if (m === "Happy") setMessage("I'm so glad you're feeling good!");
  };

  return (
    <div className="min-h-screen bg-[#fcfaff] text-slate-600 p-8 font-sans flex flex-col items-center justify-center">
      <header className="absolute top-8 left-8 right-8 flex justify-between items-center max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center">
            <Heart className="text-indigo-600" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Thera<span className="text-indigo-600">Pet</span></h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Sympathetic AI Companion</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-100 shadow-sm text-xs font-bold text-slate-500">
            <Activity size={14} className="text-indigo-400" /> Vitals: Stable
          </div>
        </div>
      </header>

      <main className="max-w-4xl w-full flex flex-col items-center gap-12 relative z-10">
        <div className="relative">
          <motion.div 
            animate={{ scale: [1, 1.05, 1], y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-64 h-64 bg-gradient-to-tr from-indigo-100 to-white rounded-[60px] shadow-2xl shadow-indigo-200/50 flex items-center justify-center relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500 to-transparent"></div>
            <Heart className="text-indigo-500/30" size={120} />
            <div className="absolute bottom-8 flex gap-2">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
            </div>
          </motion.div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -inset-8 bg-indigo-400/20 rounded-full blur-3xl -z-10"
          ></motion.div>
        </div>

        <div className="text-center max-w-lg">
          <AnimatePresence mode='wait'>
            <motion.p 
              key={message}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-medium text-slate-800 leading-relaxed mb-8"
            >
              "{message}"
            </motion.p>
          </AnimatePresence>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["Anxious", "Lonely", "Happy", "Stressed"].map(m => (
              <button 
                key={m}
                onClick={() => handleMood(m)}
                className={`px-8 py-3 rounded-2xl text-xs font-bold transition-all border ${
                  mood === m ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20' : 'bg-white text-slate-500 border-slate-100 hover:border-indigo-200'
                }`}
              >
                I FEEL {m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl mt-12">
          {[
            { label: 'Breathing', icon: <Wind />, value: 'Calm' },
            { label: 'Environment', icon: <Sparkles />, value: 'Pure' },
            { label: 'Session Time', icon: <Coffee />, value: '12 Mins' },
          ].map((item, i) => (
            <div key={i} className="bg-white/50 backdrop-blur-md p-6 rounded-[32px] border border-white flex flex-col items-center gap-2">
              <div className="text-indigo-400 mb-2">{item.icon}</div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
              <span className="text-sm font-bold text-slate-800">{item.value}</span>
            </div>
          ))}
        </div>
      </main>

      <footer className="absolute bottom-8 text-[8px] font-bold text-slate-300 uppercase tracking-[0.4em]">
        TheraPet AI • Digital Sanctuary • 2026
      </footer>
    </div>
  );
}

export default App;

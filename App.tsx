
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Star, Send, ArrowRight, Clock, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { AppPhase, WishResponse } from './types';
import { generatePersonalizedWish } from './services/geminiService';
import FloatingHearts from './components/FloatingHearts';

const App: React.FC = () => {
  const [phase, setPhase] = useState<AppPhase>('loading');
  const [wishData, setWishData] = useState<WishResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('new-year');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleRevealBirthday = useCallback(() => {
    setPhase('birthday-reveal');
    setIsGenerating(true);
    generatePersonalizedWish("Mam Ji").then(data => {
      if (data) setWishData(data);
      setIsGenerating(false);
    });
  }, []);

  const handleEnterDashboard = () => setPhase('dashboard');
  const handleOpenLetter = () => setPhase('letter');

  return (
    <div className="relative min-h-screen w-full bg-[#030303] flex flex-col items-center justify-center overflow-hidden">
      <FloatingHearts />
      
      {/* Dynamic Glow Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-pink-600/10 blur-[140px] rounded-full" 
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-700/10 blur-[140px] rounded-full" 
        />
      </div>

      <AnimatePresence mode="wait">
        {phase === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-8 z-10"
          >
            <div className="relative">
              <div className="w-24 h-24 border-t-2 border-pink-500 rounded-full animate-spin" />
              <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-pink-500 fill-pink-500/20" size={32} />
            </div>
            <p className="text-pink-200/40 tracking-[0.5em] uppercase text-[10px] font-medium">
              Curating Memories 2026
            </p>
          </motion.div>
        )}

        {phase === 'new-year' && (
          <motion.div
            key="new-year"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center z-10 px-6 max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-pink-400 text-xs font-semibold tracking-widest uppercase"
            >
              <Sparkles size={14} /> New Beginnings
            </motion.div>
            <h1 className="text-7xl md:text-9xl font-serif-elegant mb-10 leading-tight">
              Happy <br /> <span className="italic text-glow">New Year</span>
            </h1>
            <p className="text-white/40 max-w-md mx-auto mb-12 text-sm leading-relaxed tracking-wide">
              Standing at the threshold of a magnificent 2026. A year of brilliance, growth, and unparalleled beauty awaits you.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 45, 117, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRevealBirthday}
              className="px-12 py-5 bg-white text-black font-bold rounded-full hover:bg-pink-50 transition-all flex items-center gap-4 mx-auto"
            >
              Continue the Journey <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        )}

        {phase === 'birthday-reveal' && (
          <motion.div
            key="birthday-reveal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="text-center z-10 px-6"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="mb-10"
            >
              <Heart className="mx-auto text-pink-500 fill-pink-500 animate-pulse" size={100} />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-serif-elegant mb-4 text-white/50">
              But Most Significantly...
            </h2>
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-7xl md:text-9xl font-serif-elegant mb-8 text-glow text-pink-500"
            >
              HAPPY BIRTHDAY <br /> <span className="font-cursive text-white text-6xl md:text-8xl">Mam Ji</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2 }}
              className="mt-16"
            >
              <button 
                onClick={handleEnterDashboard}
                className="group relative px-10 py-4 glass-card rounded-full border-pink-500/30 text-pink-100 hover:text-white overflow-hidden transition-all"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Step Into Your Galaxy <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-pink-500/10 translate-y-full group-hover:translate-y-0 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        )}

        {phase === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-6xl px-4 py-16 z-10 grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {/* Featured Message Card */}
            <motion.div 
              className="md:col-span-8 glass-card p-10 rounded-[2.5rem] relative overflow-hidden group border-white/5"
            >
              <div className="absolute top-0 right-0 p-8 text-pink-500/20 group-hover:text-pink-500/40 transition-colors">
                <Star size={48} />
              </div>
              <div className="relative z-10">
                <span className="text-xs font-bold text-pink-500 uppercase tracking-[0.3em] mb-4 block">The Celebration</span>
                <h3 className="text-4xl md:text-5xl font-serif-elegant mb-8 leading-tight">To an Extraordinary Soul</h3>
                <p className="text-pink-50/60 leading-loose font-light text-xl max-w-2xl">
                  Mam Ji, every year the universe seems to align a little more perfectly to honor your presence. You carry a grace that is rare and a warmth that is infectious. In 2026, we toast to your infinite potential.
                </p>
                <div className="mt-12 flex flex-wrap gap-4">
                  <button 
                    onClick={handleOpenLetter}
                    className="px-10 py-4 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-all font-semibold shadow-lg shadow-pink-500/20"
                  >
                    Open Personal Letter
                  </button>
                  <div className="flex items-center gap-2 px-6 py-4 glass-card rounded-full text-sm text-pink-200/60">
                    <Calendar size={16} /> Jan 2026
                  </div>
                </div>
              </div>
            </motion.div>

            {/* AI Insight Card */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="md:col-span-4 flex flex-col gap-6"
            >
              <div className="glass-card p-8 rounded-[2.5rem] flex-1 border-pink-500/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Aura Analysis</span>
                    </div>
                    <Sparkles size={16} className="text-pink-500/50" />
                  </div>
                  
                  {isGenerating ? (
                    <div className="space-y-4 animate-pulse">
                      <div className="h-4 bg-white/5 rounded w-full" />
                      <div className="h-4 bg-white/5 rounded w-3/4" />
                      <div className="h-4 bg-white/5 rounded w-5/6" />
                    </div>
                  ) : wishData ? (
                    <div className="space-y-6">
                      <div className="italic text-2xl font-serif-elegant text-pink-100 leading-snug">
                        "{wishData.poem}"
                      </div>
                      <div className="pt-6 border-t border-white/5">
                        <h4 className="text-[10px] font-bold text-pink-500 uppercase tracking-widest mb-2">2026 Vision</h4>
                        <p className="text-sm text-white/40 leading-relaxed italic">
                          {wishData.futureVision}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-white/20 text-sm italic">Capturing the essence of your starlight...</p>
                  )}
                </div>
                
                <div className="mt-8">
                  <div className="flex items-center gap-4 text-[10px] font-bold text-white/20 uppercase tracking-widest">
                    <span>Gemini Pro</span>
                    <span className="w-1 h-1 bg-white/20 rounded-full" />
                    <span>Emotional Engine 2.6</span>
                  </div>
                </div>
              </div>

              <div className="glass-card p-6 rounded-[2rem] border-white/5 flex items-center justify-between group cursor-default">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-pink-500/10 rounded-xl text-pink-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-widest text-white/40">Mood</h5>
                    <p className="text-sm font-medium text-pink-100">Celestial Celebration</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-white/10 group-hover:text-pink-500 group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>
          </motion.div>
        )}

        {phase === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl px-6 py-16 z-10"
          >
            <div className="glass-card p-12 md:p-16 rounded-[3rem] shadow-3xl relative overflow-hidden border-white/10">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-pink-500 to-transparent" />
              
              <button 
                onClick={handleEnterDashboard}
                className="absolute top-8 right-8 text-white/30 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
              >
                Close <ArrowRight size={14} className="-rotate-45" />
              </button>
              
              <div className="mb-12">
                <h2 className="text-4xl md:text-5xl font-serif-elegant mb-2 text-pink-500">Dear Mam Ji,</h2>
                <div className="w-12 h-1 bg-pink-500/20 rounded-full" />
              </div>

              <div className="space-y-8 text-pink-50/70 font-light leading-loose text-xl">
                {wishData ? (
                  <div className="whitespace-pre-line">
                    {wishData.heartfeltMessage}
                  </div>
                ) : (
                  <p>
                    I spent a long time thinking about what to say, but words often fall short when describing someone as special as you. You are a constant source of inspiration, elegance, and warmth. 
                  </p>
                )}
                <p>
                  As we journey through 2026, I hope you remember that your light is noticed, your kindness is felt, and your presence is a gift to everyone lucky enough to know you.
                </p>
                <p className="font-serif-elegant italic text-2xl text-pink-400/80">
                  May your year be as radiant as your smile.
                </p>
              </div>
              
              <div className="mt-16 pt-10 border-t border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/30 font-bold uppercase tracking-[0.3em] mb-2">Deeply Admired By</p>
                  <p className="font-cursive text-4xl text-white">Your Well-Wisher</p>
                </div>
                <div className="p-5 bg-pink-500/10 rounded-3xl group cursor-pointer hover:bg-pink-500/20 transition-all">
                  <Heart className="text-pink-500 group-hover:scale-110 transition-transform" fill="currentColor" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Ultra-Modern Navigation */}
      {(phase === 'dashboard' || phase === 'letter') && (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 glass-card px-10 py-5 rounded-full flex gap-12 z-50 border-white/5 shadow-2xl"
        >
          <button 
            onClick={() => setPhase('dashboard')} 
            className={`flex flex-col items-center gap-1.5 transition-all group ${phase === 'dashboard' ? 'text-pink-500 scale-110' : 'text-white/30 hover:text-white'}`}
          >
            <Star size={22} className={phase === 'dashboard' ? 'fill-current' : ''} />
            <span className="text-[9px] uppercase font-bold tracking-[0.2em]">Galaxy</span>
          </button>
          <button 
            onClick={() => setPhase('letter')} 
            className={`flex flex-col items-center gap-1.5 transition-all group ${phase === 'letter' ? 'text-pink-500 scale-110' : 'text-white/30 hover:text-white'}`}
          >
            <Send size={22} className={phase === 'letter' ? 'fill-current' : ''} />
            <span className="text-[9px] uppercase font-bold tracking-[0.2em]">Enigma</span>
          </button>
        </motion.div>
      )}

      {/* Status Bar */}
      <div className="fixed top-8 right-8 hidden md:flex items-center gap-6 z-50">
        <div className="flex items-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
          <Clock size={12} />
          <span>Real-time Celebration 2.6</span>
        </div>
      </div>
    </div>
  );
};

export default App;

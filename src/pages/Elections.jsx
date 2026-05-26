import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Landmark, Vote, CheckCircle, Info } from 'lucide-react';

export default function Elections() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [voteCount, setVoteCount] = useState(1487392);
  const [voted, setVoted] = useState(false);
  const [stampActive, setStampActive] = useState(false);

  // Target: May 12, 2029 (Expected Lok Sabha polling date)
  useEffect(() => {
    const targetDate = new Date('2029-05-12T08:00:00');
    const updateCountdown = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simple Web Audio API buzzer sound
  const playBuzzer = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, ctx.currentTime); // low buzz
      
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6); // fade out

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      console.warn("Audio context not allowed by user interaction yet.", e);
    }
  };

  const handleVote = () => {
    if (voted) return;
    
    playBuzzer();
    setVoteCount(prev => prev + 1);
    setVoted(true);
    
    setTimeout(() => {
      setStampActive(true);
      confetti({
        particleCount: 100,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#5E0006', '#9B0F06', '#D53E0F', '#EED9B9']
      });
    }, 200);
  };

  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
            DEMOCRATIC RECOMPILATION PORTAL
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            2029 GENERAL ELECTION
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “The nation prepares for its first developer prime minister. Re-routing parliamentary state flows.”
          </p>
        </div>

        {/* Live Giant Countdown Ticker */}
        <div className="bg-[#5E0006] text-[#EED9B9] border-2 border-double-djp border-[#9B0F06] p-8 shadow-[8px_8px_0px_#5E0006] text-center space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
          
          {/* Cyber Parliament Watermark */}
          <div className="absolute right-0 bottom-0 top-0 w-full md:w-1/2 opacity-[0.08] pointer-events-none select-none overflow-hidden mix-blend-screen">
            <img src="/cyber_parliament.png" alt="Parliament blueprint" className="w-full h-full object-cover" />
          </div>

          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold block relative z-10">
            TIME REMAINING FOR COMPILATION (LOK SABHA '29)
          </span>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-display font-black text-4xl md:text-7xl lg:text-8xl text-[#EED9B9] tracking-tighter">
            <div className="bg-black/10 p-4 border border-[#9B0F06]/50 rounded flex flex-col items-center">
              <span>{String(timeLeft.days).padStart(2, '0')}</span>
              <span className="font-mono text-xs text-[#D53E0F] font-bold tracking-widest uppercase mt-2">DAYS</span>
            </div>
            <div className="bg-black/10 p-4 border border-[#9B0F06]/50 rounded flex flex-col items-center">
              <span>{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="font-mono text-xs text-[#D53E0F] font-bold tracking-widest uppercase mt-2">HOURS</span>
            </div>
            <div className="bg-black/10 p-4 border border-[#9B0F06]/50 rounded flex flex-col items-center">
              <span>{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="font-mono text-xs text-[#D53E0F] font-bold tracking-widest uppercase mt-2">MINUTES</span>
            </div>
            <div className="bg-black/10 p-4 border border-[#9B0F06]/50 rounded flex flex-col items-center">
              <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="font-mono text-xs text-[#D53E0F] font-bold tracking-widest uppercase mt-2">SECONDS</span>
            </div>
          </div>
        </div>

        {/* PM Candidate & Slogan Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center text-left">
          
          <div className="space-y-6">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">THE PARTY PLATFORM</span>
            <h2 className="font-display font-black text-4xl md:text-6xl text-[#5E0006] uppercase leading-none tracking-tight">
              THE DECENTRALIZED COLLECTIVE
            </h2>
            
            <p className="font-serif italic text-2xl md:text-3xl text-[#9B0F06]">
              “Minimum bugs. Maximum governance.”
            </p>

            <p className="font-sans text-sm md:text-base text-[#5E0006]/85 leading-relaxed">
              We pledge to run the administration like a nationwide open-source syndicate. No single figures, no bloated hierarchies. Complete transparent public branch logs (PRs for bill reviews), and immediate deprecation of outdated policies.
            </p>

            <div className="flex gap-4 font-mono text-xs text-[#5E0006]/60">
              <span className="flex items-center gap-1.5"><Landmark className="w-4 h-4 text-[#D53E0F]" /> Seat: All 543 Constituencies</span>
              <span className="flex items-center gap-1.5"><Flame className="w-4 h-4 text-[#D53E0F]" /> Symbol: The Flame</span>
            </div>
          </div>

          {/* Interactive Voting Simulator Card */}
          <div className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[6px_6px_0px_#5E0006] relative overflow-hidden flex flex-col justify-between min-h-[300px]">
            <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
            
            <div className="border-b border-[#5E0006]/20 pb-4 mb-4 flex justify-between items-center">
              <div>
                <span className="font-mono text-[9px] text-[#D53E0F] font-bold uppercase tracking-widest block">WIDGET 03 // SIMULATION</span>
                <h3 className="font-display font-black text-lg text-[#5E0006] uppercase">DEMO VOTING BOOTH</h3>
              </div>
              <Vote className="w-6 h-6 text-[#D53E0F]" />
            </div>

            <div className="py-4 space-y-4 relative z-10">
              <div className="border border-[#5E0006] p-4 bg-white/40 rounded flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-[#5E0006] p-2 text-[#EED9B9] rounded-full border border-[#9B0F06]">
                    <Flame className="w-5 h-5 fill-[#D53E0F] text-[#D53E0F]" />
                  </div>
                  <div className="text-left font-mono">
                    <div className="font-bold text-xs uppercase">DEVELOPER JANATA PARTY (DJP)</div>
                    <div className="text-[9px] text-[#5E0006]/60">Symbol: The Flame (MANDATE '29)</div>
                  </div>
                </div>

                <button 
                  onClick={handleVote}
                  disabled={voted}
                  className={`w-12 h-12 rounded-full border-4 border-[#5E0006] transition-all duration-200 shadow-md ${
                    voted 
                      ? 'bg-rose-700 hover:scale-100 cursor-not-allowed border-rose-900' 
                      : 'bg-emerald-600 hover:scale-105 active:scale-95 cursor-pointer border-emerald-800'
                  }`}
                  title="Press to Vote"
                />
              </div>

              {voted && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-500/10 border border-emerald-700/30 p-3 text-xs text-emerald-800 font-mono rounded flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Vote registered successfully! EVM buzzer triggered. Mock electorate: {voteCount.toLocaleString()} votes.</span>
                </motion.div>
              )}
            </div>

            {stampActive && (
              <div className="absolute top-[30%] left-[20%] pointer-events-none z-20 animate-stamp">
                <div className="border-4 border-double border-emerald-700 text-emerald-700 bg-emerald-50 px-4 py-2 font-mono text-sm font-black tracking-widest uppercase transform rotate-[-15deg] opacity-90 shadow-lg">
                  VOTED // DJP
                </div>
              </div>
            )}

            <div className="flex gap-1 items-center font-mono text-[9px] text-[#5E0006]/60 leading-none">
              <Info className="w-3.5 h-3.5 text-[#D53E0F] flex-shrink-0" />
              <span>Each click emits a brief SAWTOOTH synthesizer buzzer sound simulating local polling machine behaviors.</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

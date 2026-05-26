import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ShieldCheck, HelpCircle, AlertTriangle, Printer, Download, Terminal } from 'lucide-react';
import { playKeyclack, playEnterclack, playSuccessChime } from '../utils/audio';

export default function AIWelfare() {
  const [formData, setFormData] = useState({
    monthlyPrompts: '500',
    breakdowns: '5',
    openTabs: '40',
    criedDeployment: 'yes',
    preferredModel: 'claude-3-5-sonnet',
    tutorialHours: '12',
    unfinishedProjects: '18'
  });

  const [status, setStatus] = useState('idle'); // idle | submitting | verified | approved
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [stampActive, setStampActive] = useState(false);

  // 3D Voucher tilt and shine states
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shineStyle, setShineStyle] = useState({ opacity: 0 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    
    // Calculate rotation (-12deg to 12deg)
    const rX = -((y - box.height / 2) / (box.height / 2)) * 12;
    const rY = ((x - box.width / 2) / (box.width / 2)) * 12;
    
    setRotateX(rX);
    setRotateY(rY);
    
    setShineStyle({
      opacity: 0.15,
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.85) 0%, transparent 60%)`,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setShineStyle({ opacity: 0 });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    playKeyclack();
  };

  const submitForm = (e) => {
    e.preventDefault();
    playEnterclack();
    setStatus('submitting');
    setTerminalLogs([]);

    const logs = [
      "Initializing connection to DJP Central Registry...",
      "Reading local git configurations...",
      "Warning: Local coffee supply status: CRITICAL.",
      "Parsing browser history for Stack Overflow answers...",
      "Analyzing unfinished project repositories on GitHub...",
      "Found 34 node_modules folders consuming 40GB of storage...",
      "Calculating exhaustion index (Formula: Tabs / Sleep)...",
      "Connecting to Aadhaar biometric database...",
      "Biometrics verified: Tears detected on spacebar.",
      "Profile status: ACUTE COGNITIVE BURNOUT.",
      "Applying Developer Welfare Act (Section 404)...",
      "Allocating subsidized token reserves...",
      "Finalizing certificate generation..."
    ];

    let logIdx = 0;
    const interval = setInterval(() => {
      if (logIdx < logs.length) {
        setTerminalLogs(prev => [...prev, logs[logIdx]]);
        logIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          playSuccessChime();
          setStatus('approved');
          // Trigger confetti
          setTimeout(() => {
            confetti({
              particleCount: 150,
              spread: 80,
              origin: { y: 0.6 },
              colors: ['#5E0006', '#9B0F06', '#D53E0F', '#EED9B9']
            });
            setStampActive(true);
          }, 400);
        }, 800);
      }
    }, 300);
  };

  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
            NATIONAL AI WELFARE MISSION (NAWM)
          </span>
          <h1 className="font-display font-black text-5xl md:text-7xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            GPT SUBSIDY SCHEME
          </h1>
          <p className="font-serif italic text-lg md:text-xl text-[#9B0F06]">
            “Apply for state-funded tokens. No credit card required. Certified by the Ministry of Prompt Engineering.”
          </p>
        </div>

        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#EED9B9] border-2 border-double-djp border-[#5E0006] p-6 md:p-10 shadow-[8px_8px_0px_#5E0006] relative"
            >
              <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
              
              <div className="border-b border-[#5E0006]/20 pb-4 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <span className="font-mono text-xs text-[#5E0006]/60">FORM-DJP-404 // APPLICATION FOR COGNITIVE SUBSIDY</span>
                <span className="bg-[#9B0F06] text-[#EED9B9] text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  STATUS: OPEN
                </span>
              </div>

              <form onSubmit={submitForm} className="space-y-6 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Monthly Prompts */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                      Monthly AI Prompt Usage:
                    </label>
                    <select 
                      name="monthlyPrompts" 
                      value={formData.monthlyPrompts}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-[#5E0006] p-2.5 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                    >
                      <option value="500">Under 500 prompts (Starter)</option>
                      <option value="1500">500 - 2,000 prompts (Standard)</option>
                      <option value="5000">2,000 - 10,000 prompts (Severe Dependency)</option>
                      <option value="10000">10,000+ prompts (Practically AI-driven)</option>
                    </select>
                  </div>

                  {/* Debugging Breakdowns */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                      Emotional breakdowns / week:
                    </label>
                    <input 
                      type="number" 
                      name="breakdowns"
                      value={formData.breakdowns}
                      onChange={handleInputChange}
                      min="0"
                      className="w-full bg-transparent border border-[#5E0006] p-2 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                      required
                    />
                  </div>

                  {/* Open Tabs */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                      Average open browser tabs:
                    </label>
                    <input 
                      type="number" 
                      name="openTabs"
                      value={formData.openTabs}
                      onChange={handleInputChange}
                      min="1"
                      className="w-full bg-transparent border border-[#5E0006] p-2 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                      required
                    />
                  </div>

                  {/* Preferred Model */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                      Preferred AI Model:
                    </label>
                    <select 
                      name="preferredModel" 
                      value={formData.preferredModel}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-[#5E0006] p-2.5 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                    >
                      <option value="claude-3-5-sonnet">Claude 3.5 Sonnet (Aesthetic & Intelligent)</option>
                      <option value="gpt-4o">GPT-4o (Productive but boring)</option>
                      <option value="gemini-1-5-pro">Gemini 1.5 Pro (Massive Context Window)</option>
                      <option value="grok-3">Grok 3 (Highly Caffeinated)</option>
                    </select>
                  </div>

                  {/* Hours spent watching tutorials */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                      Hours spent in Tutorial Hell / week:
                    </label>
                    <input 
                      type="number" 
                      name="tutorialHours"
                      value={formData.tutorialHours}
                      onChange={handleInputChange}
                      min="0"
                      className="w-full bg-transparent border border-[#5E0006] p-2 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                      required
                    />
                  </div>

                  {/* Unfinished side projects */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                      Total unfinished side projects:
                    </label>
                    <input 
                      type="number" 
                      name="unfinishedProjects"
                      value={formData.unfinishedProjects}
                      onChange={handleInputChange}
                      min="0"
                      className="w-full bg-transparent border border-[#5E0006] p-2 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                      required
                    />
                  </div>
                </div>

                {/* Have you cried during deployment? */}
                <div className="space-y-2 pt-2">
                  <span className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                    Have you cried during a production deployment?
                  </span>
                  <div className="flex space-x-6 font-mono text-sm text-[#5E0006]">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="criedDeployment" 
                        value="yes"
                        checked={formData.criedDeployment === 'yes'}
                        onChange={handleInputChange}
                        className="accent-[#5E0006] cursor-pointer"
                      />
                      <span>Yes (Frequently)</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="criedDeployment" 
                        value="no"
                        checked={formData.criedDeployment === 'no'}
                        onChange={handleInputChange}
                        className="accent-[#5E0006] cursor-pointer"
                      />
                      <span>No (I have become numb)</span>
                    </label>
                  </div>
                </div>

                {/* Info alert box */}
                <div className="p-4 bg-[#5E0006]/5 border border-[#5E0006]/20 text-xs font-sans text-[#5E0006]/85 rounded leading-relaxed flex gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#D53E0F] flex-shrink-0" />
                  <span>
                    <strong>Disclaimer:</strong> False claims regarding coding suffering will result in compilation failure and automatic linting investigations. Your GitHub commit frequency will be referenced.
                  </span>
                </div>

                <div className="pt-4 flex justify-end">
                  <button 
                    type="submit" 
                    className="w-full md:w-auto px-8 py-4 bg-[#5E0006] text-[#EED9B9] font-display font-extrabold uppercase text-sm tracking-wider rounded border border-[#5E0006] hover:bg-[#D53E0F] hover:border-[#D53E0F] hover:text-[#EED9B9] transition-all duration-300 cursor-pointer shadow-lg"
                  >
                    SUBMIT TO THE REPUBLIC
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {status === 'submitting' && (
            <motion.div
              key="verification"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-black/95 text-emerald-400 p-6 md:p-8 rounded-lg shadow-2xl font-mono text-xs md:text-sm text-left border border-emerald-800/40 relative min-h-[360px] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-emerald-800/40 pb-3 mb-4 text-emerald-600 font-bold uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Terminal className="w-4 h-4" /> SECURE D-NET SYSTEM</span>
                  <span className="animate-pulse">PROCESSING...</span>
                </div>
                <div className="space-y-1.5 h-[240px] overflow-y-auto pr-2">
                  {terminalLogs.map((log, idx) => (
                    <div key={idx}>
                      <span className="text-emerald-700 mr-2">➜</span>
                      {log}
                    </div>
                  ))}
                  <div className="animate-pulse text-emerald-300">_</div>
                </div>
              </div>
              
              <div className="w-full bg-emerald-950/40 h-2 rounded overflow-hidden border border-emerald-800/20 mt-4">
                <motion.div 
                  className="bg-emerald-500 h-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 4.2 }}
                />
              </div>
            </motion.div>
          )}

          {status === 'approved' && (
            <motion.div
              key="approved"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-[#EED9B9] border-2 border-double-djp border-[#5E0006] p-8 md:p-12 shadow-[8px_8px_0px_#5E0006] relative text-center space-y-8 max-w-2xl mx-auto overflow-hidden"
            >
              <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
              <div className="absolute inset-0 bg-halftone opacity-[0.05] pointer-events-none" />

              {/* Verified Badge */}
              <div className="flex justify-center">
                <div className="bg-[#5E0006] p-4 text-[#EED9B9] rounded-full border-4 border-[#9B0F06] animate-bounce">
                  <ShieldCheck className="w-10 h-10" />
                </div>
              </div>

              {/* Congratulations Header */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">STATE GRANTED COGNITIVE WELFARE</span>
                <h2 className="font-display font-black text-3xl md:text-5xl text-[#5E0006] uppercase tracking-tight leading-none">
                  CONGRATULATIONS CITIZEN
                </h2>
                <p className="font-serif italic text-lg md:text-xl text-[#9B0F06]">
                  “Your exhaustion certificate has been compiled and cataloged.”
                </p>
              </div>

              {/* Voucher Ticket Details */}
              <div className="perspective-1000 py-4">
                <motion.div
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                  }}
                  animate={{ rotateX, rotateY }}
                  transition={{ type: 'spring', damping: 20, stiffness: 150 }}
                  className="border-2 border-dashed border-[#5E0006]/40 p-6 bg-white/30 rounded relative max-w-md mx-auto text-left font-mono text-xs md:text-sm text-[#5E0006] space-y-4 preserve-3d cursor-default shadow-lg"
                >
                  {/* Glossy light overlay */}
                  <div 
                    className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded z-30" 
                    style={shineStyle} 
                  />

                  {stampActive && (
                    <div className="absolute top-[20%] right-[10%] pointer-events-none z-20 animate-stamp">
                      <div className="border-4 border-double border-rose-700 text-rose-700 bg-rose-50 px-4 py-2 font-mono text-sm font-black tracking-widest uppercase transform rotate-[-12deg] opacity-90 shadow-lg">
                        APPROVED // DJP
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center border-b border-[#5E0006]/20 pb-2" style={{ transform: 'translateZ(30px)' }}>
                    <span className="font-bold">BENEFICIARY SPECIFICATION</span>
                    <span className="text-[10px] text-[#D53E0F]">TICKET #DJP-29-AIW</span>
                  </div>

                  <div className="space-y-1" style={{ transform: 'translateZ(40px)' }}>
                    <div><span className="text-[#5E0006]/60">ALLOCATION:</span> <span className="font-bold">15 FREE DAILY PROMPTS</span></div>
                    <div><span className="text-[#5E0006]/60">COGNITIVE COMP:</span> <span className="font-bold">STATE EMOTIONAL SUPPORT</span></div>
                    <div><span className="text-[#5E0006]/60">VERDICT STATUS:</span> <span className="font-bold text-rose-700">CRITICAL DEV EXHAUSTION</span></div>
                    <div><span className="text-[#5E0006]/60">VERIFIED MODEL:</span> <span className="font-bold uppercase">{formData.preferredModel.replace(/-/g, ' ')}</span></div>
                  </div>

                  <div className="border-t border-[#5E0006]/20 pt-2 text-[10px] text-[#5E0006]/60 leading-tight" style={{ transform: 'translateZ(30px)' }}>
                    Present this verification token to any authorized AI subscription gateway to redeem your developer equity. Powered by the central compute grids.
                  </div>
                </motion.div>
              </div>

              {/* Utility Buttons */}
              <div className="flex justify-center gap-4 pt-4">
                <button 
                  onClick={() => { playEnterclack(); window.print(); }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-[#5E0006] text-[#EED9B9] font-mono text-xs uppercase tracking-wider font-extrabold hover:bg-[#D53E0F] transition-all duration-300 cursor-pointer shadow-md"
                >
                  <Printer className="w-4 h-4" /> Print Certificate
                </button>
                <button 
                  onClick={() => { playKeyclack(); setStatus('idle'); }}
                  className="px-5 py-2.5 bg-transparent text-[#5E0006] font-mono text-xs uppercase tracking-wider font-extrabold border border-[#5E0006] hover:bg-[#5E0006] hover:text-[#EED9B9] transition-all duration-300 cursor-pointer"
                >
                  Apply Again
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

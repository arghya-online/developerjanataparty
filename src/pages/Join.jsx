import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { User, LayoutGrid, HeartCrack, Printer, Sparkles, Terminal } from 'lucide-react';
import { playKeyclack, playEnterclack, playSuccessChime } from '../utils/audio';

export default function Join() {
  const [formData, setFormData] = useState({
    name: '',
    github: '',
    framework: 'react',
    aiLevel: 'extreme',
    yearsSuffering: '2',
    debugMethod: 'console.log'
  });

  const [registered, setRegistered] = useState(false);
  const [cardId, setCardId] = useState('');

  // 3D Card tilt and shine states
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

  const handleRegister = (e) => {
    e.preventDefault();
    playSuccessChime();
    // Generate a random membership ID e.g., DJP-2029-8742-9903
    const randomId = `DJP-29-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
    setCardId(randomId);
    setRegistered(true);

    // Confetti effect
    confetti({
      particleCount: 120,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#5E0006', '#9B0F06', '#D53E0F', '#EED9B9']
    });
  };

  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
            ENLIST IN THE DIGITAL SINDYCATE
          </span>
          <h1 className="font-display font-black text-5xl md:text-7xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            JOIN THE MOVEMENT
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “Commit yourself to the repository of the people. Join 1.4 Lakh developers standing against poor architectures.”
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!registered ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 md:p-10 shadow-[6px_6px_0px_#5E0006] relative"
            >
              <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
              
              <form onSubmit={handleRegister} className="space-y-6 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] flex items-center gap-1.5">
                      <User className="w-4 h-4 text-[#D53E0F]" /> Full Name:
                    </label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Ada Lovelace"
                      className="w-full bg-transparent border border-[#5E0006] p-2 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                      required
                    />
                  </div>

                  {/* GitHub Username */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-[#D53E0F] fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg> GitHub Username:
                    </label>
                    <input 
                      type="text" 
                      name="github" 
                      value={formData.github}
                      onChange={handleInputChange}
                      placeholder="e.g., dev-patriot"
                      className="w-full bg-transparent border border-[#5E0006] p-2 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                      required
                    />
                  </div>

                  {/* Favorite Framework */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] flex items-center gap-1.5">
                      <LayoutGrid className="w-4 h-4 text-[#D53E0F]" /> Favorite Framework:
                    </label>
                    <select 
                      name="framework" 
                      value={formData.framework}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-[#5E0006] p-2.5 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                    >
                      <option value="react">React / Next.js (Exhausting Standard)</option>
                      <option value="vue">Vue / Nuxt (Elegant Alternative)</option>
                      <option value="svelte">Svelte / SvelteKit (Minimalist Rebel)</option>
                      <option value="angular">Angular (Enterprise Bureaucracy)</option>
                      <option value="vanilla">Vanilla JS (Pure Anarchist)</option>
                    </select>
                  </div>

                  {/* Years of suffering */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] flex items-center gap-1.5">
                      <HeartCrack className="w-4 h-4 text-[#D53E0F]" /> Years of Coding Suffering:
                    </label>
                    <input 
                      type="number" 
                      name="yearsSuffering"
                      value={formData.yearsSuffering}
                      onChange={handleInputChange}
                      min="0"
                      className="w-full bg-transparent border border-[#5E0006] p-2 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                      required
                    />
                  </div>

                  {/* AI Dependency Level */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] block">
                      AI Co-Pilot Dependency Level:
                    </label>
                    <select 
                      name="aiLevel" 
                      value={formData.aiLevel}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-[#5E0006] p-2.5 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                    >
                      <option value="none">Zero (Luddite / Purist)</option>
                      <option value="low">Low (Only for Regex/boilerplate)</option>
                      <option value="moderate">Moderate (Saves typing time)</option>
                      <option value="extreme">Extreme (Can't center a div without it)</option>
                    </select>
                  </div>

                  {/* Preferred Debugging Method */}
                  <div className="space-y-2">
                    <label className="font-display font-bold text-sm uppercase tracking-wider text-[#5E0006] flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-[#D53E0F]" /> Preferred Debugging:
                    </label>
                    <select 
                      name="debugMethod" 
                      value={formData.debugMethod}
                      onChange={handleInputChange}
                      className="w-full bg-transparent border border-[#5E0006] p-2.5 font-mono text-sm focus:outline-[#D53E0F] text-[#5E0006]"
                    >
                      <option value="console.log">console.log() / print() (Traditional)</option>
                      <option value="debugger">Breakpoints / Debugger (Sleek Inspector)</option>
                      <option value="gdb">GDB (Terminal Veteran)</option>
                      <option value="gpt">Asking AI to figure it out (Modern)</option>
                      <option value="prayer">Staring at code and praying (Faith-based)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button 
                    type="submit" 
                    className="w-full md:w-auto px-8 py-4 bg-[#5E0006] text-[#EED9B9] font-display font-extrabold uppercase text-sm tracking-wider rounded border border-[#5E0006] hover:bg-[#D53E0F] hover:border-[#D53E0F] hover:text-[#EED9B9] transition-all duration-300 cursor-pointer shadow-lg"
                  >
                    JOIN THE DIGITAL REVOLUTION
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Membership Card Layout (styled like a luxury premium ID card) */}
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
                  className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 max-w-md mx-auto shadow-[8px_8px_0px_#5E0006] relative overflow-hidden text-left flex flex-col justify-between aspect-[1.6/1] min-h-[300px] preserve-3d cursor-default"
                >
                  <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-10 pointer-events-none" />
                  <div className="absolute inset-0 bg-halftone opacity-[0.05] pointer-events-none" />
                  
                  {/* Glossy light overlay */}
                  <div 
                    className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded z-30" 
                    style={shineStyle} 
                  />

                  {/* ID Card Header */}
                  <div className="flex justify-between items-start border-b-2 border-[#5E0006] pb-3" style={{ transform: 'translateZ(30px)' }}>
                    <div>
                      <h3 className="font-display font-black text-xl text-[#5E0006] uppercase tracking-tight leading-none">
                        DEVELOPER JANATA PARTY
                      </h3>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#D53E0F] font-bold">
                        National Cadre Identity Card
                      </span>
                    </div>
                    <div className="border border-[#5E0006] px-1.5 py-0.5 rounded bg-[#5E0006] text-[#EED9B9] font-mono text-[8px] tracking-wider uppercase font-bold">
                      CADRE '29
                    </div>
                  </div>

                  {/* ID Card Middle Body */}
                  <div className="grid grid-cols-3 gap-4 py-4 items-center relative z-10" style={{ transform: 'translateZ(40px)' }}>
                    {/* Photo holder placeholder */}
                    <div className="col-span-1 aspect-square border border-[#5E0006] bg-[#5E0006]/5 flex flex-col items-center justify-center p-2 text-center rounded relative">
                      <User className="w-8 h-8 text-[#5E0006]/40" />
                      <span className="font-mono text-[6px] text-[#5E0006]/50 uppercase tracking-tighter mt-1 block">PHOTO REQUIRED</span>
                    </div>

                    {/* Card Info details */}
                    <div className="col-span-2 font-mono text-[10px] text-[#5E0006] space-y-1">
                      <div><span className="text-[#5E0006]/50 uppercase">NAME:</span> <span className="font-bold uppercase">{formData.name}</span></div>
                      <div><span className="text-[#5E0006]/50 uppercase">GITHUB:</span> <span className="font-bold">@{formData.github}</span></div>
                      <div><span className="text-[#5E0006]/50 uppercase">FRAMEWORK:</span> <span className="font-bold uppercase">{formData.framework}</span></div>
                      <div><span className="text-[#5E0006]/50 uppercase">SUFFERING:</span> <span className="font-bold">{formData.yearsSuffering} YEARS</span></div>
                      <div><span className="text-[#5E0006]/50 uppercase">DEBUG:</span> <span className="font-bold uppercase">{formData.debugMethod}</span></div>
                    </div>
                  </div>

                  {/* ID Card Footer */}
                  <div className="border-t border-[#5E0006]/20 pt-3 flex justify-between items-center relative z-10" style={{ transform: 'translateZ(30px)' }}>
                    <div>
                      <span className="font-mono text-[8px] text-[#5E0006]/50 block">MEMBERSHIP NUMBER:</span>
                      <span className="font-mono text-[10px] font-bold text-[#5E0006]">{cardId}</span>
                    </div>
                    
                    {/* QR code mock */}
                    <div className="w-10 h-10 border border-[#5E0006] p-1 bg-white rounded">
                      {/* Simulated vector QR code pixels */}
                      <svg viewBox="0 0 10 10" className="w-full h-full fill-[#5E0006]">
                        <rect x="0" y="0" width="3" height="3" />
                        <rect x="7" y="0" width="3" height="3" />
                        <rect x="0" y="7" width="3" height="3" />
                        <rect x="4" y="4" width="2" height="2" />
                        <rect x="2" y="5" width="1" height="1" />
                        <rect x="5" y="1" width="1" height="2" />
                        <rect x="8" y="5" width="2" height="1" />
                        <rect x="6" y="8" width="2" height="2" />
                      </svg>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Utility Tools */}
              <div className="flex justify-center gap-4">
                <button 
                  onClick={() => { playEnterclack(); window.print(); }}
                  className="flex items-center gap-2 px-6 py-3 bg-[#5E0006] text-[#EED9B9] font-mono text-xs uppercase tracking-wider font-extrabold hover:bg-[#D53E0F] transition-all duration-300 cursor-pointer shadow-md"
                >
                  <Printer className="w-4 h-4" /> Print ID Card
                </button>
                <button 
                  onClick={() => { playKeyclack(); setRegistered(false); }}
                  className="px-6 py-3 bg-transparent text-[#5E0006] font-mono text-xs uppercase tracking-wider font-extrabold border border-[#5E0006] hover:bg-[#5E0006] hover:text-[#EED9B9] transition-all duration-300 cursor-pointer"
                >
                  Edit Registration
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

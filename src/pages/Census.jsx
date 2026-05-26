import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Coffee, Moon, GitCommit, HeartCrack, Info } from 'lucide-react';
import { playKeyclack } from '../utils/audio';

const CENSUS_DATA = {
  karnataka: {
    name: "Karnataka (Silicon Plateau)",
    sleep: "4.1 hours",
    framework: "React/Next.js",
    burnout: "98%",
    tabs: "54 tabs",
    coffee: "Nationally Critical",
    aiDependency: "Extreme (96%)",
    x: 35, y: 70, r: 24,
    color: "fill-rose-700/80 stroke-rose-900"
  },
  maharashtra: {
    name: "Maharashtra (Financial Tech Hub)",
    sleep: "4.8 hours",
    framework: "Angular/Java",
    burnout: "89%",
    tabs: "42 tabs",
    coffee: "High (Espresso)",
    aiDependency: "Moderate (74%)",
    x: 32, y: 48, r: 20,
    color: "fill-amber-700/80 stroke-amber-900"
  },
  westbengal: {
    name: "West Bengal (Cultural Code Hub)",
    sleep: "4.7 hours",
    framework: "React/Vue",
    burnout: "92%",
    tabs: "37 tabs",
    coffee: "Excessive (Chai)",
    aiDependency: "Severe (88%)",
    x: 75, y: 42, r: 18,
    color: "fill-orange-700/80 stroke-orange-900"
  },
  delhincr: {
    name: "Delhi NCR (Capital Dev Grid)",
    sleep: "4.5 hours",
    framework: "Python/Next.js",
    burnout: "95%",
    tabs: "48 tabs",
    coffee: "Critical (Caffeine Pills)",
    aiDependency: "Extreme (91%)",
    x: 45, y: 22, r: 22,
    color: "fill-red-700/80 stroke-red-900"
  },
  tamilnadu: {
    name: "Tamil Nadu (SaaS Coast)",
    sleep: "5.1 hours",
    framework: "Svelte/Rust",
    burnout: "91%",
    tabs: "31 tabs",
    coffee: "Strategic (Filter Coffee)",
    aiDependency: "High (82%)",
    x: 42, y: 88, r: 20,
    color: "fill-yellow-700/80 stroke-yellow-900"
  },
  telangana: {
    name: "Telangana (Cyberabad Grid)",
    sleep: "4.3 hours",
    framework: "TypeScript/Node",
    burnout: "93%",
    tabs: "45 tabs",
    coffee: "Very High (Irani Chai)",
    aiDependency: "High (87%)",
    x: 45, y: 58, r: 18,
    color: "fill-rose-700/80 stroke-rose-900"
  }
};

export default function Census() {
  const [selectedHub, setSelectedHub] = useState('karnataka');
  const currentData = CENSUS_DATA[selectedHub];

  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
            NATIONAL DEVELOPER CENSUS • STATISTICAL BLUEPRINT
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            DEVELOPER CENSUS
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “Real-time telemetry showing developer exhaustion metrics, sleep deficits, and coffee levels across the Union.”
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Interactive Map Block */}
          <div className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[6px_6px_0px_#5E0006] relative flex flex-col justify-between">
            <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
            
            <div className="text-left mb-6">
              <span className="font-mono text-[10px] text-[#D53E0F] font-bold uppercase tracking-widest">WIDGET 01 // HUB SELECTION</span>
              <h3 className="font-display font-black text-2xl text-[#5E0006] uppercase">INTERACTIVE HUB MATRIX</h3>
              <p className="font-sans text-xs text-[#5E0006]/70">Tap a major developer hub to fetch state-level burnout statistics.</p>
            </div>

            {/* SVG Visual Map */}
            <div className="w-full aspect-[4/5] max-h-[460px] bg-[#5E0006]/5 border border-[#5E0006]/20 relative rounded p-4 flex items-center justify-center">
              <svg viewBox="0 0 100 110" className="w-full h-full max-h-[380px]">
                {/* Simplified border outline of India */}
                <path 
                  d="M45,5 L60,12 L55,20 L68,25 L75,32 L85,38 L72,42 L76,52 L70,55 L65,65 L55,75 L45,95 L40,105 L35,95 L30,85 L25,75 L28,65 L18,60 L24,50 L20,40 L30,30 L38,20 Z" 
                  fill="none" 
                  stroke="#5E0006" 
                  strokeWidth="0.8" 
                  strokeDasharray="2,2" 
                  className="opacity-40"
                />

                {/* Grid network lines linking hubs */}
                <line x1="45" y1="22" x2="32" y2="48" stroke="#5E0006" strokeWidth="0.5" className="opacity-20" />
                <line x1="32" y1="48" x2="35" y2="70" stroke="#5E0006" strokeWidth="0.5" className="opacity-20" />
                <line x1="35" y1="70" x2="42" y2="88" stroke="#5E0006" strokeWidth="0.5" className="opacity-20" />
                <line x1="35" y1="70" x2="45" y2="58" stroke="#5E0006" strokeWidth="0.5" className="opacity-20" />
                <line x1="75" y1="42" x2="45" y2="22" stroke="#5E0006" strokeWidth="0.5" className="opacity-20" />
                <line x1="75" y1="42" x2="45" y2="58" stroke="#5E0006" strokeWidth="0.5" className="opacity-20" />

                {/* Hub Dots */}
                {Object.keys(CENSUS_DATA).map((key) => {
                  const hub = CENSUS_DATA[key];
                  const isSelected = selectedHub === key;
                  return (
                    <g 
                      key={key} 
                      onClick={() => { playKeyclack(); setSelectedHub(key); }}
                      className="cursor-pointer group"
                    >
                      <circle 
                        cx={hub.x} 
                        cy={hub.y} 
                        r={isSelected ? 6 : 4} 
                        className={`transition-all duration-300 ${isSelected ? 'fill-[#D53E0F]' : 'fill-[#5E0006] group-hover:fill-[#9B0F06]'}`} 
                      />
                      <circle 
                        cx={hub.x} 
                        cy={hub.y} 
                        r={isSelected ? 12 : 8} 
                        fill="none" 
                        stroke={isSelected ? '#D53E0F' : '#5E0006'} 
                        strokeWidth="1" 
                        className={`transition-all duration-300 ${isSelected ? 'animate-ping opacity-60' : 'opacity-20 group-hover:opacity-40'}`} 
                      />
                      {/* State name text badge */}
                      <text 
                        x={hub.x + 8} 
                        y={hub.y + 3} 
                        className={`font-mono text-[5px] uppercase tracking-wider ${isSelected ? 'fill-[#D53E0F] font-bold' : 'fill-[#5E0006]/70 group-hover:fill-[#5E0006]'}`}
                      >
                        {key.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            
            <div className="mt-4 flex gap-1.5 items-center font-mono text-[9px] text-[#5E0006]/60 leading-none">
              <Info className="w-3.5 h-3.5 text-[#D53E0F] flex-shrink-0" />
              <span>Click network hubs to load telemetry metrics. Stats gathered via git repository inspection and tea stall audits.</span>
            </div>
          </div>

          {/* Statistics Dashboard Block */}
          <div className="bg-[#5E0006] text-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[6px_6px_0px_#9B0F06] relative flex flex-col justify-between">
            <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-center border-b border-[#EED9B9]/20 pb-4 mb-6">
                <div>
                  <span className="font-mono text-[10px] text-[#D53E0F] font-bold uppercase tracking-widest block">WIDGET 02 // TELEMETRY READOUT</span>
                  <h3 className="font-display font-black text-2xl tracking-tight uppercase leading-none">
                    {currentData.name}
                  </h3>
                </div>
                <span className="font-mono text-xs bg-[#D53E0F] text-[#EED9B9] px-2 py-0.5 rounded font-bold uppercase">
                  VERIFIED
                </span>
              </div>

              {/* Census Stats Output */}
              <div className="space-y-6">
                
                {/* Burnout Bar */}
                <div className="space-y-1.5 text-left">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="flex items-center gap-1"><HeartCrack className="w-3.5 h-3.5 text-[#D53E0F]" /> BURNOUT INDEX:</span>
                    <span className="font-bold text-[#D53E0F]">{currentData.burnout}</span>
                  </div>
                  <div className="w-full bg-[#EED9B9]/10 h-2.5 rounded overflow-hidden border border-[#EED9B9]/20">
                    <motion.div 
                      className="bg-[#D53E0F] h-full"
                      initial={{ width: '0%' }}
                      animate={{ width: currentData.burnout }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                </div>

                {/* Sleep Deficit */}
                <div className="flex justify-between items-center border-b border-[#EED9B9]/10 pb-2.5 text-left">
                  <span className="font-mono text-xs flex items-center gap-1.5 text-[#EED9B9]/70">
                    <Moon className="w-4 h-4 text-[#D53E0F]" /> Average Nightly Sleep:
                  </span>
                  <span className="font-display font-black text-xl tracking-tight">{currentData.sleep}</span>
                </div>

                {/* Most Used Framework */}
                <div className="flex justify-between items-center border-b border-[#EED9B9]/10 pb-2.5 text-left">
                  <span className="font-mono text-xs flex items-center gap-1.5 text-[#EED9B9]/70">
                    <GitCommit className="w-4 h-4 text-[#D53E0F]" /> Primary Framework:
                  </span>
                  <span className="font-mono text-sm font-bold uppercase">{currentData.framework}</span>
                </div>

                {/* Average tabs open */}
                <div className="flex justify-between items-center border-b border-[#EED9B9]/10 pb-2.5 text-left">
                  <span className="font-mono text-xs flex items-center gap-1.5 text-[#EED9B9]/70">
                    <Info className="w-4 h-4 text-[#D53E0F]" /> Average Open Browser Tabs:
                  </span>
                  <span className="font-display font-black text-xl tracking-tight">{currentData.tabs}</span>
                </div>

                {/* Coffee consumption */}
                <div className="flex justify-between items-center border-b border-[#EED9B9]/10 pb-2.5 text-left">
                  <span className="font-mono text-xs flex items-center gap-1.5 text-[#EED9B9]/70">
                    <Coffee className="w-4 h-4 text-[#D53E0F]" /> Coffee Dependency:
                  </span>
                  <span className="font-mono text-sm font-bold uppercase">{currentData.coffee}</span>
                </div>

                {/* AI Dependency */}
                <div className="flex justify-between items-center pb-2.5 text-left">
                  <span className="font-mono text-xs flex items-center gap-1.5 text-[#EED9B9]/70">
                    <Info className="w-4 h-4 text-[#D53E0F]" /> AI Co-pilot reliance:
                  </span>
                  <span className="font-display font-black text-lg text-[#D53E0F]">{currentData.aiDependency}</span>
                </div>

              </div>
            </div>

            <div className="pt-6 border-t border-[#EED9B9]/10 font-mono text-[9px] text-[#EED9B9]/50 text-left">
              REGISTRY CODE: DJP-CNS-IN-2029 // CLOUD SYSTEM LOGGED
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

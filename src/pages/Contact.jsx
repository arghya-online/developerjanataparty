import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Terminal, Phone, Mail, FileCheck } from 'lucide-react';
import { playKeyclack, playEnterclack, playSuccessChime } from '../utils/audio';

export default function Contact() {
  const [consoleInput, setConsoleInput] = useState('');
  const [terminalOutput, setTerminalOutput] = useState([
    "DJP Headquarters Grievance System initialized.",
    "Ready for remote queries. Input your report and deploy."
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setConsoleInput(e.target.value);
    playKeyclack();
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!consoleInput.trim() || isSubmitting) return;

    playEnterclack();
    setIsSubmitting(true);
    const query = consoleInput;
    setConsoleInput('');

    setTerminalOutput(prev => [
      ...prev,
      `$ git commit -m "grievance: ${query.slice(0, 30)}${query.length > 30 ? '...' : ''}"`,
      "connecting to central.developerjanataparty.org...",
      "compressing complaint payload..."
    ]);

    setTimeout(() => {
      playSuccessChime();
      setTerminalOutput(prev => [
        ...prev,
        "writing objects: 100% (3/3), done.",
        "Total 3 (delta 1), reused 0 (delta 0)",
        "remote: Resolve status: QUEUED FOR CABINET REVIEW.",
        "remote: Status Code: 202 ACCEPTED // TICKET #" + Math.floor(100000 + Math.random() * 900000),
        "To github.com/djp-india/grievances.git",
        "   a9f34d1..e409b82  main -> main",
        "✓ Thank you, citizen. Your report has been pushed."
      ]);
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
            CENTRAL COMMUNICATIONS COMMAND
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            CONTACT & HEADQUARTERS
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “Send encrypted logs, report corporate exploitation, or visit our central stack.”
          </p>
        </div>

        {/* Address and Terminal Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Address & HQ Info */}
          <div className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 md:p-8 shadow-[6px_6px_0px_#5E0006] text-left flex flex-col justify-between space-y-8">
            <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
                PHYSICAL NODE LOCATION
              </span>
              
              <h2 className="font-display font-black text-3xl text-[#5E0006] uppercase tracking-tight leading-none">
                DJP HQ // BENGALURU
              </h2>

              <div className="space-y-4 font-mono text-xs md:text-sm text-[#5E0006]/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D53E0F] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">OFFICIAL ADDRESS:</span>
                    <span>Block 404, Stack Overflow Marg, near Electronic City Phase 1, Bengaluru, Karnataka 560100</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D53E0F] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">COMMUNICATION LINE:</span>
                    <span>+91 80 404-5E00 (Local rates apply)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D53E0F] flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">ENCRYPTED MAILBOX:</span>
                    <span>headquarters@developerjanataparty.org</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Vector Map Blueprint of Block 404 */}
            <div className="border border-[#5E0006]/20 bg-[#5E0006]/5 p-4 rounded aspect-[1.8/1] flex flex-col justify-between font-mono text-[9px] text-[#5E0006]/60 relative">
              <span className="font-bold uppercase tracking-wider block border-b border-[#5E0006]/20 pb-1 mb-2">CADRE SCHEMATIC MAP: BLOCK 404</span>
              
              {/* SVG Blueprint */}
              <svg viewBox="0 0 100 45" className="w-full h-full stroke-[#5E0006]" strokeWidth="0.5" fill="none" opacity="0.6">
                {/* Streets Grid */}
                <line x1="0" y1="15" x2="100" y2="15" strokeDasharray="2,2" />
                <line x1="0" y1="35" x2="100" y2="35" strokeDasharray="2,2" />
                <line x1="30" y1="0" x2="30" y2="45" strokeDasharray="2,2" />
                <line x1="75" y1="0" x2="75" y2="45" strokeDasharray="2,2" />
                
                {/* HQ Building shape */}
                <rect x="40" y="5" width="25" height="25" fill="#5E0006" className="opacity-15" />
                <rect x="40" y="5" width="25" height="25" strokeWidth="1" />
                
                {/* Labels */}
                <text x="43" y="18" className="font-mono text-[4px] font-bold fill-[#5E0006]">DJP HEADQUARTERS</text>
                <text x="32" y="42" className="font-mono text-[3px] fill-[#5E0006]/80">STACK OVERFLOW MARG</text>
                <text x="78" y="10" className="font-mono text-[3px] fill-[#5E0006]/80">COFFEE HIGHWAY</text>
              </svg>

              <span className="text-[8px] text-right text-[#D53E0F] font-bold">✓ LOAD BALANCED ENDPOINT</span>
            </div>

          </div>

          {/* Interactive Grievance Terminal */}
          <div className="bg-[#5E0006] text-[#EED9B9] border-2 border-[#5E0006] p-6 md:p-8 shadow-[6px_6px_0px_#9B0F06] flex flex-col justify-between text-left relative overflow-hidden">
            <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-center border-b border-[#EED9B9]/20 pb-4 mb-4">
                <div>
                  <span className="font-mono text-[10px] text-[#D53E0F] font-bold uppercase tracking-widest block">SYSTEM PORTAL // GRIEVANCES</span>
                  <h3 className="font-display font-black text-2xl tracking-tight uppercase leading-none">
                    COMPLAIN IN MONOSPACE
                  </h3>
                </div>
                <Terminal className="w-6 h-6 text-[#D53E0F]" />
              </div>

              {/* Terminal Logs Output */}
              <div className="bg-black/40 border border-[#9B0F06] p-4 rounded font-mono text-xs md:text-sm h-[260px] overflow-y-auto space-y-1.5 bg-[#170606]">
                {terminalOutput.map((line, idx) => (
                  <div 
                    key={idx} 
                    className={`${
                      line.startsWith('$') 
                        ? 'text-[#EED9B9] font-semibold' 
                        : line.startsWith('✓') 
                          ? 'text-emerald-400 font-bold' 
                          : 'text-[#EED9B9]/70'
                    }`}
                  >
                    {line.startsWith('$') ? (
                      <>
                        <span className="text-[#D53E0F] mr-1.5">➜</span>
                        {line.slice(2)}
                      </>
                    ) : (
                      line
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal input form */}
            <form onSubmit={handleTerminalSubmit} className="pt-4 border-t border-[#EED9B9]/10 mt-6 flex gap-2">
              <div className="text-[#D53E0F] font-mono text-base font-bold flex items-center">➜</div>
              <input 
                type="text" 
                value={consoleInput}
                onChange={handleInputChange}
                placeholder="type report here... e.g. 'Stipend delayed'"
                className="w-full bg-transparent border-b border-[#EED9B9]/40 focus:border-[#D53E0F] py-1.5 font-mono text-xs md:text-sm text-[#EED9B9] focus:outline-none"
                disabled={isSubmitting}
                required
              />
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-[#D53E0F] text-[#EED9B9] px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#EED9B9] hover:text-[#5E0006] transition-all duration-200 cursor-pointer flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" /> DEPLOY
              </button>
            </form>

          </div>

        </div>
      </div>
    </div>
  );
}

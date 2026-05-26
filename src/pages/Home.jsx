import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TermIcon, ShieldAlert, BadgeInfo, HelpCircle, Flame, Server, Cpu, Play } from 'lucide-react';
import { playKeyclack, playEnterclack } from '../utils/audio';

// Import subpage sections to build the unified portal
import Manifesto from './Manifesto';
import Census from './Census';
import Ministries from './Ministries';
import AIWelfare from './AIWelfare';
import Elections from './Elections';
import Press from './Press';
import Join from './Join';
import Contact from './Contact';

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isBooting, setIsBooting] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);
  const [bootLogs, setBootLogs] = useState([]);

  // Boot sequence simulation
  useEffect(() => {
    if (!isBooting) return;
    const logs = [
      "djp-os v2029.05.12 initializing central kernel...",
      "allocating token memory buffers... 100% OK",
      "monitoring caffeinated resource supplies... CRITICAL WARNING",
      "indexing 1.4 Billion national software bugs...",
      "opening PR for democracy.js update branches...",
      "resolving dependency conflict: exposure vs currency...",
      "welcome, comrade developer. system boot complete."
    ];
    let idx = 0;
    const logInterval = setInterval(() => {
      if (idx < logs.length) {
        setBootLogs(prev => [...prev, logs[idx]]);
        setBootProgress(p => p + 15);
        idx++;
      } else {
        clearInterval(logInterval);
        setTimeout(() => {
          setIsBooting(false);
        }, 600);
      }
    }, 250);
    return () => clearInterval(logInterval);
  }, [isBooting]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX - window.innerWidth / 2) / 35,
        y: (e.clientY - window.innerHeight / 2) / 35,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Floating widgets in hero (made draggable for extreme engagement!)
  const floatingItems = [
    {
      title: "VS Code Editor (Click & Drag)",
      content: "const isExhausted = true;\nwhile(isExhausted) {\n  drinkCoffee();\n  debugCode();\n}",
      style: "top-[15%] left-[3%] rotate-[-6deg] hidden md:block",
      icon: <TermIcon className="w-4 h-4 text-emerald-500" />,
      color: "border-emerald-700 bg-emerald-950/10 cursor-grab active:cursor-grabbing"
    },
    {
      title: "AI Invoice (Click & Drag)",
      content: "Description: GPT Plus Subsidy\nAmount Due: $20.00 USD\nStatus: OVERDUE (Account Suspended)",
      style: "top-[25%] right-[4%] rotate-[8deg]",
      icon: <ShieldAlert className="w-4 h-4 text-rose-500" />,
      color: "border-rose-700 bg-rose-950/10 cursor-grab active:cursor-grabbing"
    },
    {
      title: "Internship Offer (Click & Drag)",
      content: "Thank you for applying. We are thrilled to offer you a role. Stipend: Exposure (5 years Kubernetes required).",
      style: "bottom-[20%] left-[4%] rotate-[5deg] hidden lg:block",
      icon: <BadgeInfo className="w-4 h-4 text-[#D53E0F]" />,
      color: "border-[#D53E0F] bg-orange-950/10 cursor-grab active:cursor-grabbing"
    },
    {
      title: "Stack Overflow (Click & Drag)",
      content: "Q: How to center a div?\nA: Thread closed as duplicate. User banned in 2012. Read docs.",
      style: "bottom-[22%] right-[5%] rotate-[-4deg]",
      icon: <HelpCircle className="w-4 h-4 text-amber-500" />,
      color: "border-amber-700 bg-amber-950/10 cursor-grab active:cursor-grabbing"
    }
  ];

  const scrollToSection = (id) => {
    playEnterclack();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-transparent overflow-hidden">
      
      {/* RETRO PRELOADER BOOT OVERLAY */}
      <AnimatePresence>
        {isBooting && (
          <motion.div 
            key="preloader"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.5 } }}
            className="fixed inset-0 bg-[#0e0404] text-emerald-500 z-[9999] flex flex-col justify-between p-6 font-mono text-xs md:text-sm select-none"
          >
            <div className="absolute inset-0 bg-grain opacity-[0.12] pointer-events-none" />
            <div className="max-w-3xl mx-auto w-full pt-10 space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-900 pb-3 mb-6">
                <span className="flex items-center gap-2 font-bold text-[#D53E0F] animate-pulse">
                  <Cpu className="w-5 h-5" /> DJP-OS SYSTEM LOADER
                </span>
                <span className="text-[#EED9B9]">EST. 2029</span>
              </div>
              
              <div className="space-y-1 text-left min-h-[220px]">
                {bootLogs.map((log, i) => (
                  <div key={i} className="flex items-start">
                    <span className="text-emerald-700 mr-2">➜</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="max-w-3xl mx-auto w-full pb-10 space-y-2">
              <div className="flex justify-between text-[10px] text-emerald-700">
                <span>COMPILING CORE VARIABLES...</span>
                <span>{Math.min(bootProgress, 100)}%</span>
              </div>
              <div className="w-full bg-emerald-950 h-2 rounded-full overflow-hidden border border-emerald-900">
                <div 
                  className="bg-emerald-500 h-full transition-all duration-200" 
                  style={{ width: `${Math.min(bootProgress, 100)}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. CINEMATIC HERO SECTION */}
      <section id="root" className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative pt-16">
        
        {/* Halftone backdrop */}
        <div className="absolute inset-0 bg-halftone opacity-[0.15] pointer-events-none" />

        {/* Draggable Parallax Floating Cards */}
        {floatingItems.map((item, idx) => (
          <motion.div
            key={idx}
            drag
            dragConstraints={{ left: -150, right: 150, top: -150, bottom: 150 }}
            whileDrag={{ scale: 1.05, rotate: 0, zIndex: 50 }}
            className={`absolute p-4 border rounded-md shadow-2xl max-w-[290px] font-mono text-[10px] text-[#5E0006] backdrop-blur-md select-none transition-shadow hover:shadow-[#9B0F06]/20 ${item.style} ${item.color} z-30`}
            animate={{
              x: mousePos.x * (idx + 1.2),
              y: mousePos.y * (idx + 0.8),
            }}
            transition={{ type: 'spring', damping: 30, stiffness: 120 }}
          >
            <div className="flex items-center justify-between border-b border-[#5E0006]/20 pb-1.5 mb-2 font-bold uppercase tracking-wider">
              <div className="flex items-center space-x-1.5">
                {item.icon}
                <span>{item.title}</span>
              </div>
              <span className="text-[8px] bg-[#5E0006]/10 px-1 rounded text-[#D53E0F]">DRAG</span>
            </div>
            <pre className="whitespace-pre-wrap leading-tight text-[#5E0006]/85 text-left">{item.content}</pre>
          </motion.div>
        ))}

        {/* Hero Content */}
        <div className="max-w-4xl mx-auto relative z-20 space-y-8 mt-12">
          
          {/* Logo Badge */}
          <div className="flex flex-col items-center space-y-4">
            <motion.div 
              className="bg-[#5E0006] p-4 text-[#EED9B9] rounded-full border-4 border-[#9B0F06] shadow-xl"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <Flame className="w-14 h-14 fill-[#D53E0F] text-[#D53E0F]" />
            </motion.div>
            
            <div className="space-y-1">
              <h2 className="font-display font-black text-2xl md:text-3xl tracking-widest text-[#5E0006] uppercase leading-none">
                DEVELOPER JANATA PARTY
              </h2>
              <p className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
                ★ THE REVOLUTIONARY SYNDICATE OF THE UNCOMPILED ★
              </p>
            </div>
          </div>

          {/* Slogans */}
          <div className="space-y-4">
            <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl text-[#5E0006] leading-[0.95] tracking-tighter uppercase ink-bleed">
              WE DEBUG <br/>THE NATION.
            </h1>
            <h2 className="font-serif italic text-3xl md:text-5xl lg:text-6xl text-[#9B0F06] leading-tight">
              “Yet still pay monthly for GPT Plus.”
            </h2>
          </div>

          <p className="font-sans text-base md:text-lg text-[#5E0006] font-medium tracking-tight max-w-xl mx-auto leading-relaxed border-y border-[#5E0006]/20 py-4">
            An Indian political coalition built by exhausted coders, designers, and open-source patriots. We maintain the digital infrastructure, yet we cannot afford compute licenses. It is time to update the state code.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button 
              onClick={() => scrollToSection('manifesto-sec')}
              className="w-full sm:w-auto px-8 py-4 bg-[#5E0006] text-[#EED9B9] font-display font-extrabold uppercase text-sm tracking-wider rounded border-2 border-[#5E0006] shadow-lg hover:bg-transparent hover:text-[#5E0006] transition-all duration-300 relative group overflow-hidden cursor-pointer"
            >
              <span className="relative z-10">READ THE RESOLUTIONS</span>
              <div className="absolute inset-0 bg-[#D53E0F] scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300 -z-0" />
            </button>

            <button 
              onClick={() => scrollToSection('welfare-sec')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-[#5E0006] font-display font-extrabold uppercase text-sm tracking-wider rounded border-2 border-[#5E0006] shadow-lg hover:bg-[#5E0006] hover:text-[#EED9B9] transition-all duration-300 cursor-pointer"
            >
              APPLY FOR FREE GPT
            </button>
          </div>
        </div>
      </section>

      {/* 2. WHY THIS PARTY EXISTS SECTION */}
      <section id="why-exists-sec" className="py-24 px-4 md:px-8 border-t border-[#5E0006] bg-transparent relative">
        <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5" />
        <div className="max-w-4xl mx-auto">
          
          <div className="border-b border-[#5E0006] pb-6 mb-10 text-center">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">SECTION 01 // MOTIVATION</span>
            <h2 className="font-display font-black text-4xl md:text-7xl uppercase text-[#5E0006] tracking-tighter mt-2 leading-none">
              THE INTERNET RUNS ON EXHAUSTED PEOPLE.
            </h2>
          </div>

          <div className="max-w-3xl mx-auto text-left mb-12 font-serif text-2xl md:text-3xl text-[#5E0006] leading-relaxed dropcap border-b border-[#5E0006]/10 pb-8">
            Every digital interface we tap, every database query we run, and every microservice loop that handles the modern Indian economy is built by developers working late into the night. Yet the system remains completely unoptimized for their survival. The Developer Janata Party stands for the human compilation layer of our society.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mt-8">
            {/* Box 1 */}
            <div className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[4px_4px_0px_#5E0006] relative">
              <span className="font-mono text-[10px] text-[#D53E0F] font-bold block uppercase tracking-widest mb-2">01 / THE 3AM ENGINE</span>
              <h3 className="font-display font-black text-xl text-[#5E0006] uppercase mb-2">THE PIPELINES WE CARRY</h3>
              <p className="font-sans text-sm text-[#5E0006]/85 leading-relaxed">
                Every payment portal, food delivery algorithm, and social scroll runs on lines of code written by sleep-deprived developers at 3:00 AM. We built the digital nation—yet we remain invisible inputs.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[4px_4px_0px_#5E0006] relative">
              <span className="font-mono text-[10px] text-[#D53E0F] font-bold block uppercase tracking-widest mb-2">02 / THE TOKENS TAX</span>
              <h3 className="font-display font-black text-xl text-[#5E0006] uppercase mb-2">EXCLUDED FROM THE FUTURE</h3>
              <p className="font-sans text-sm text-[#5E0006]/85 leading-relaxed">
                We provided the code repositories that trained the global models. Yet we are locked behind a $20/month subscription wall to access GPT Plus. Premium compute should be a public state-subsidized asset.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[4px_4px_0px_#5E0006] relative">
              <span className="font-mono text-[10px] text-[#D53E0F] font-bold block uppercase tracking-widest mb-2">03 / CODE GATEKEEPING</span>
              <h3 className="font-display font-black text-xl text-[#5E0006] uppercase mb-2">GHOSTED BY ALGORITHMS</h3>
              <p className="font-sans text-sm text-[#5E0006]/85 leading-relaxed">
                Students are trapped in tutorial hell copying outdated frameworks. Developers undergo 9 rounds of interviews testing complex mathematical puzzles, only to be ghosted by automated recruiters.
              </p>
            </div>

            {/* Box 4 */}
            <div className="bg-[#5E0006] text-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[4px_4px_0px_#D53E0F] relative">
              <span className="font-mono text-[10px] text-[#D53E0F] font-bold block uppercase tracking-widest mb-2">04 / THE SYSTEM RESET</span>
              <h3 className="font-display font-black text-xl text-[#EED9B9] uppercase mb-2">OUR OPEN-SOURCE DECREE</h3>
              <p className="font-sans text-sm text-[#EED9B9]/85 leading-relaxed">
                This is not a career—it is a digital subscription model. The DJP exists to write real developer rights, regulate recruiter behavior, and mandate free state compute access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MANIFESTO SECTION */}
      <div id="manifesto-sec" className="border-t border-[#5E0006]">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 02 // THE RESOLUTIONS & CORE DEMANDS
        </div>
        <Manifesto />
      </div>

      {/* 4. CENSUS DASHBOARD SECTION */}
      <div id="census-sec" className="border-t border-[#5E0006]">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 03 // GEOGRAPHIC DEVELOPMENT CENSUS
        </div>
        <Census />
      </div>

      {/* 5. MINISTRIES SECTION */}
      <div id="ministries-sec" className="border-t border-[#5E0006]">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 04 // FEDERAL CABINET DIRECTORY
        </div>
        <Ministries />
      </div>

      {/* 6. SUBSIDIZED GPT FORM SECTION */}
      <div id="welfare-sec" className="border-t border-[#5E0006]">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 05 // NATIONAL WELFARE APPLICATION
        </div>
        <AIWelfare />
      </div>

      {/* 7. ELECTION COUNTDOWN SECTION */}
      <div id="elections-sec" className="border-t border-[#5E0006]">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 06 // LOK SABHA 2029 COMPILATION COUNTDOWN
        </div>
        <Elections />
      </div>

      {/* 8. PRESS & PROPAGANDA SECTION */}
      <div id="press-sec" className="border-t border-[#5E0006]">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 07 // THE DAILY COMPILER ARCHIVE
        </div>
        <Press />
      </div>

      {/* 9. JOIN THE MOVEMENT SECTION */}
      <div id="join-sec" className="border-t border-[#5E0006]">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 08 // ENLISTMENT CONTROLLER
        </div>
        <Join />
      </div>

      {/* 10. CONTACT & HEADQUARTERS SECTION */}
      <div id="contact-sec" className="border-t border-[#5E0006] pb-12">
        <div className="bg-[#5E0006]/5 py-4 border-b border-[#5E0006] text-center font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
          SECTION 09 // PHYSICAL TERMINAL ENDPOINTS
        </div>
        <Contact />
      </div>

    </div>
  );
}

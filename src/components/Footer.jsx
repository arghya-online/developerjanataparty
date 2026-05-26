import { Terminal, Heart } from 'lucide-react';
import { playKeyclack, playEnterclack } from '../utils/audio';
import { useEffect, useState } from 'react';

export default function Footer() {
  const [terminalLines, setTerminalLines] = useState([]);
  const [cursorBlink, setCursorBlink] = useState(true);
  const [crtMode, setCrtMode] = useState(false);

  const toggleCrt = () => {
    playKeyclack();
    const nextCrt = !crtMode;
    setCrtMode(nextCrt);
    if (nextCrt) {
      document.documentElement.classList.add('crt-mode');
    } else {
      document.documentElement.classList.remove('crt-mode');
    }
  };


  // Terminal animation simulation loop
  useEffect(() => {
    const scripts = [
      { text: "$ npm install equality --global", delay: 800 },
      { text: "fetching registry.developerjanataparty.org/equality...", delay: 600 },
      { text: "downloading [====================] 100% (0.0s)", delay: 800 },
      { text: "added 1 package (djp-equality-v1.0.0) in 1.4s", delay: 1000 },
      { text: "$ npm run debug-nation", delay: 1200 },
      { text: "analyzing national_repository...", delay: 600 },
      { text: "404 errors found in bureaucracy.js", delay: 800 },
      { text: "hotfixing state_management.py...", delay: 800 },
      { text: "✓ compile successful: 1.4 Billion citizens running smoothly.", delay: 1500 },
      { text: "$ _", delay: 2000, clear: true }
    ];

    let currentIdx = 0;
    let timeoutId;

    const runScript = () => {
      const step = scripts[currentIdx];
      if (!step) {
        currentIdx = 0;
        timeoutId = setTimeout(runScript, 500);
        return;
      }

      if (step.clear) {
        setTerminalLines([]);
        currentIdx = 0;
        timeoutId = setTimeout(runScript, 1000);
      } else {
        setTerminalLines(prev => [...prev, step.text]);
        currentIdx++;
        timeoutId = setTimeout(runScript, step.delay);
      }
    };

    runScript();
    return () => clearTimeout(timeoutId);
  }, []);

  // Cursor blink interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorBlink(b => !b);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-[#5E0006] text-[#EED9B9] border-t border-[#9B0F06] py-16 px-4 md:px-8 mt-auto relative z-10 overflow-hidden">
      {/* Newspaper grid divider lines */}
      <div className="absolute inset-0 bg-halftone opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

        {/* Texts */}
        <div className="space-y-6">
          <h2 className="font-serif italic text-4xl md:text-6xl text-[#EED9B9] tracking-tight leading-none ink-bleed">
            “THE PEOPLE DEMAND PREMIUM ACCESS.”
          </h2>
          <p className="font-display font-medium text-lg md:text-2xl text-[#D53E0F] tracking-tight">
            We were promised the future. Yet we are still clicking 'I am not a robot' captchas.
          </p>
          <p className="font-sans text-sm text-[#EED9B9]/70 max-w-lg leading-relaxed">
            The Developer Janata Party is a registered open-source democratic syndicate. We build the interfaces, compile the backends, and maintain the cloud. Our policies are open-source and PRs are always welcome.
          </p>

          <div className="flex items-center space-x-6 text-[#EED9B9]/60 font-mono text-xs pt-4">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-[#D53E0F]" /> LICENSE: MIT-POLITICAL
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#D53E0F] fill-none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg> github.com/djp-india
            </span>
          </div>
        </div>

        {/* Animated Terminal */}
        <div className="bg-black/40 border border-[#9B0F06] rounded-lg overflow-hidden shadow-2xl backdrop-blur-sm">
          <div className="bg-[#9B0F06]/20 border-b border-[#9B0F06]/40 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#5E0006]" />
              <span className="w-3 h-3 rounded-full bg-[#D53E0F]" />
              <span className="w-3 h-3 rounded-full bg-[#EED9B9]/40" />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#EED9B9]/50">
              djp-terminal ~ v1.0.0
            </span>
          </div>
          <div className="p-5 font-mono text-xs md:text-sm text-left min-h-[220px] max-h-[260px] overflow-y-auto space-y-1 bg-[#1a0808]">
            {terminalLines.map((line, idx) => (
              <div
                key={idx}
                className={`${line.startsWith('$')
                    ? 'text-[#EED9B9] font-semibold'
                    : line.startsWith('✓')
                      ? 'text-[#D53E0F] font-bold'
                      : 'text-[#EED9B9]/80'
                  }`}
              >
                {line.startsWith('$') ? (
                  <>
                    <span className="text-[#D53E0F] mr-2">➜</span>
                    {line.slice(2)}
                  </>
                ) : (
                  line
                )}
              </div>
            ))}
            {terminalLines.length === 0 && (
              <div>
                <span className="text-[#D53E0F] mr-2">➜</span>
                <span className={`border-r border-[#EED9B9] ${cursorBlink ? 'border-opacity-100' : 'border-opacity-0'}`}>
                  &nbsp;
                </span>
              </div>
            )}
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-[#9B0F06]/40 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-[#EED9B9]/50 gap-4">
        <span>© {new Date().getFullYear()} DEVELOPER JANATA PARTY. ALL RIGHTS DEPRECATED.</span>

        {/* Toggle CRT */}
        <button
          onClick={toggleCrt}
          className="px-3 py-1.5 border border-[#EED9B9]/30 hover:border-[#D53E0F] hover:text-[#D53E0F] text-[#EED9B9]/80 rounded transition-all duration-200 cursor-pointer flex items-center gap-1.5 uppercase text-[10px] tracking-wider"
        >
          <span className={`w-2 h-2 rounded-full ${crtMode ? 'bg-[#D53E0F] animate-pulse' : 'bg-neutral-600'}`} />
          CRT MONITOR MODE
        </button>

        <span className="flex items-center gap-1.5">
          Made with <Heart className="w-3.5 h-3.5 fill-[#D53E0F] text-[#D53E0F]" /> by code-exhausted patriots
        </span>
      </div>
    </footer>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Terminal, Cpu, Award } from 'lucide-react';

const FOUNDER = {
  name: "Arghya Majumdar",
  role: "Founder & National Convenor",
  quote: "“Started coding to build projects. Ended up building a political revolution.”",
  bulletPoints: [
    "Believes no student should suffer on free AI tiers.",
    "Advocates for humane developer rights and universal compute access.",
    "Known for surviving on caffeine, debugging at 3 AM, and emotionally depending on GitHub Copilot."
  ],
  gender: "male",
  seed: "arghya"
};

const LEADERS = [
  {
    name: "Rishiraj Sen",
    role: "Minister of Prompt Engineering",
    quote: "“The prompt is mightier than the compiler if you structure it correctly.”",
    achievement: "Drafted the National Cursor Subsidy Act. Banned phrases like 'As an AI language model' from state speeches.",
    gender: "male",
    seed: "rishi"
  },
  {
    name: "Arnab Dutta",
    role: "Minister of Open Source Affairs",
    quote: "“Unpaid open-source contributors deserve national pensions.”",
    achievement: "Passed a bill to force big tech companies to contribute 5% of their net revenue back to npm package maintainers.",
    gender: "male",
    seed: "arnab"
  },
  {
    name: "Aritra Bose",
    role: "Head of Burnout Rehabilitation",
    quote: "“Production deployment is not a measure of human value.”",
    achievement: "Established 500+ emergency nap centers in tech hubs like Electronic City and Salt Lake Sector V.",
    gender: "male",
    seed: "aritra"
  },
  {
    name: "Sayan Roy",
    role: "Chief Meme Strategist",
    quote: "“A well-targeted meme is worth more than a thousand billboards.”",
    achievement: "Decreased party acquisition costs by 87% through highly relatable Git commit memes.",
    gender: "male",
    seed: "sayan"
  },
  {
    name: "Devansh Kapoor",
    role: "Minister of AI Welfare Distribution",
    quote: "“Compute is a basic human right, alongside water and electricity.”",
    achievement: "Launched the 'DJP Prompt Ration Card' scheme, giving 15 API calls daily to engineering students.",
    gender: "male",
    seed: "devansh"
  },
  {
    name: "Priyanshu Mehta",
    role: "Secretary of National Deployment Security",
    quote: "“No server goes down on my watch without a signed ministerial decree.”",
    achievement: "Banned Friday afternoon deployments. Violators are sentenced to write documentation in Notepad.",
    gender: "male",
    seed: "priyanshu"
  },
  {
    name: "Kavya Sharma",
    role: "Head of UX Equality Commission",
    quote: "“No citizen shall be subjected to unaligned buttons or non-responsive tables.”",
    achievement: "Introduced the CSS Alignment Act, enforcing federal penalties for poor flexbox practices.",
    gender: "female",
    seed: "kavya"
  }
];

// Helper to render customized inline SVG avatars for high-end vector look
function VectorPortrait({ seed, gender, className }) {
  // We draw elegant retro line-art characters with contrasting color backgrounds
  const isFemale = gender === 'female';
  
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={`w-full h-full object-cover transition-all duration-500 filter grayscale group-hover:grayscale-0 border-2 border-[#5E0006] bg-[#EED9B9] ${className}`}
    >
      <rect width="100" height="100" fill="#EED9B9" />
      {/* Background shape */}
      <circle cx="50" cy="50" r="38" fill="#5E0006" className="opacity-15 group-hover:fill-[#D53E0F] group-hover:opacity-20 transition-all duration-500" />
      <polygon points="20,100 80,100 70,75 30,75" fill="#5E0006" className="group-hover:fill-[#9B0F06] transition-colors duration-500" />
      
      {/* Face outline */}
      <ellipse cx="50" cy="45" rx="18" ry="20" fill="#EED9B9" stroke="#5E0006" strokeWidth="2.5" />
      
      {/* Hair */}
      {isFemale ? (
        <path d="M28,45 C28,25 72,25 72,45 C72,55 76,65 74,75 C70,68 66,72 66,55" fill="none" stroke="#5E0006" strokeWidth="3" />
      ) : (
        <path d="M30,38 C32,25 68,25 70,38 C70,38 72,32 60,30 C50,28 35,32 30,38" fill="#5E0006" />
      )}
      
      {/* Eyes */}
      <circle cx="43" cy="44" r="2.5" fill="#5E0006" />
      <circle cx="57" cy="44" r="2.5" fill="#5E0006" />
      
      {/* Glasses (every developer needs glasses!) */}
      <circle cx="43" cy="44" r="5" fill="none" stroke="#5E0006" strokeWidth="1.5" />
      <circle cx="57" cy="44" r="5" fill="none" stroke="#5E0006" strokeWidth="1.5" />
      <line x1="48" y1="44" x2="52" y2="44" stroke="#5E0006" strokeWidth="1.5" />
      <line x1="38" y1="44" x2="35" y2="42" stroke="#5E0006" strokeWidth="1.5" />
      <line x1="62" y1="44" x2="65" y2="42" stroke="#5E0006" strokeWidth="1.5" />
      
      {/* Nose and mouth */}
      <path d="M50,44 L50,49" stroke="#5E0006" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M45,55 Q50,58 55,55" fill="none" stroke="#5E0006" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Leadership() {
  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
            COMMITTEE OF REVOLUTIONARY GENERALS
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            THE LEADERSHIP
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “Exhausted developers who stopped debugging code and started debugging the country.”
          </p>
        </div>

        {/* PARTY FOUNDER HERO CARD */}
        <motion.div
          className="border-double-djp border-[#5E0006] p-8 md:p-12 bg-[#EED9B9] shadow-[8px_8px_0px_#5E0006] relative overflow-hidden group grid grid-cols-1 lg:grid-cols-3 gap-8 items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5" />

          {/* Portrait Column */}
          <div className="w-full aspect-square max-w-[260px] mx-auto lg:mx-0 overflow-hidden border-2 border-[#5E0006] rounded shadow-2xl">
            <img 
              src="/djp_founder.png" 
              alt="Arghya Majumdar" 
              className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" 
            />
          </div>

          {/* Bio Column */}
          <div className="lg:col-span-2 space-y-6 text-left relative z-10">
            <div>
              <span className="font-mono text-[#D53E0F] font-bold text-xs uppercase tracking-widest">DJP FOUNDER</span>
              <h2 className="font-display font-black text-3xl md:text-5xl text-[#5E0006] uppercase leading-none mt-1">
                {FOUNDER.name}
              </h2>
              <p className="font-mono text-sm text-[#9B0F06] uppercase tracking-wider font-semibold">
                {FOUNDER.role}
              </p>
            </div>

            <p className="font-serif italic text-2xl md:text-3xl text-[#5E0006] leading-snug">
              {FOUNDER.quote}
            </p>

            <ul className="space-y-2.5 font-sans text-sm md:text-base text-[#5E0006]/80 pl-4 border-l-2 border-[#D53E0F]">
              {FOUNDER.bulletPoints.map((bp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#D53E0F] font-bold mt-0.5">•</span>
                  <span>{bp}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-6 pt-2 font-mono text-xs text-[#5E0006]/60">
              <span className="flex items-center gap-1.5"><Coffee className="w-4 h-4 text-[#D53E0F]" /> 8+ cups/day</span>
              <span className="flex items-center gap-1.5"><Terminal className="w-4 h-4 text-[#D53E0F]" /> Vim user</span>
            </div>
          </div>
        </motion.div>

        {/* OTHER MEMBERS LIST */}
        <div className="space-y-10">
          <div className="border-b-2 border-[#5E0006] pb-3 text-left">
            <h3 className="font-display font-black text-2xl md:text-4xl text-[#5E0006] uppercase">
              THE SHADOW CABINET
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LEADERS.map((leader, index) => (
              <motion.div
                key={leader.name}
                className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[4px_4px_0px_#5E0006] relative overflow-hidden group flex flex-col md:flex-row gap-6 items-start hover:shadow-[6px_6px_0px_#5E0006] transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5" />

                {/* Avatar */}
                <div className="w-24 h-24 flex-shrink-0 mx-auto md:mx-0">
                  <VectorPortrait seed={leader.seed} gender={leader.gender} />
                </div>

                {/* Info */}
                <div className="text-left space-y-3 relative z-10">
                  <div>
                    <h4 className="font-display font-black text-xl text-[#5E0006] uppercase leading-none">
                      {leader.name}
                    </h4>
                    <span className="font-mono text-[11px] text-[#D53E0F] uppercase tracking-wider font-bold">
                      {leader.role}
                    </span>
                  </div>

                  <p className="font-serif italic text-base text-[#9B0F06] leading-snug">
                    {leader.quote}
                  </p>

                  <p className="font-sans text-xs text-[#5E0006]/75 leading-relaxed bg-[#5E0006]/5 p-2.5 rounded border border-[#5E0006]/10">
                    <span className="font-bold text-[#D53E0F] uppercase block text-[9px] tracking-widest mb-0.5">MAJOR INTERVENTION:</span>
                    {leader.achievement}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

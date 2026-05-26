import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CalendarRange, DollarSign, CloudLightning, MessageSquareCode, Network, Sparkles } from 'lucide-react';

const DEMANDS = [
  {
    id: "01",
    title: "UNIVERSAL AI ACCESS ACT",
    subtitle: "Digital Welfare Scheme",
    icon: <Sparkles className="w-10 h-10 text-[#D53E0F]" />,
    description: "Every citizen deserves free access to GPT Plus, Claude Pro, Gemini Advanced, Grok Premium, Cursor Pro, and GitHub Copilot. Sponsored by the state's Digital Sovereignty Fund.",
    stampText: "DEMANDED",
    sealColor: "text-rose-700 border-rose-700 bg-rose-500/10"
  },
  {
    id: "02",
    title: "NATIONAL MENTAL HEALTH LEAVE",
    subtitle: "Bug-Fix Trauma Compensation",
    icon: <CalendarRange className="w-10 h-10 text-[#D53E0F]" />,
    description: "Every developer must receive post-deployment recovery leave, bug-fix trauma compensation, and mandatory burnout vacations after critical outages.",
    stampText: "APPROVED",
    sealColor: "text-emerald-700 border-emerald-700 bg-emerald-500/10"
  },
  {
    id: "03",
    title: "PAID INTERNSHIP BILL",
    subtitle: "Exposure is Not Currency",
    icon: <DollarSign className="w-10 h-10 text-[#D53E0F]" />,
    description: "Minimum stipend law of ₹25,000/month for all tech internships. Paying developers in 'exposure' or 'learning opportunities' will be classified as white-collar crime.",
    stampText: "DEMANDED",
    sealColor: "text-rose-700 border-rose-700 bg-rose-500/10"
  },
  {
    id: "04",
    title: "THE RIGHT TO DISCONNECT",
    subtitle: "Anti-Slack Encroachment",
    icon: <Network className="w-10 h-10 text-[#D53E0F]" />,
    description: "No Slack, Teams, or WhatsApp messages related to work after 7:00 PM. Corporate violators will be taxed per out-of-hours notification.",
    stampText: "APPROVED",
    sealColor: "text-emerald-700 border-emerald-700 bg-emerald-500/10"
  },
  {
    id: "05",
    title: "FREE GPU COMPUTE FOR STUDENTS",
    subtitle: "Democratize Silicon Valley",
    icon: <CloudLightning className="w-10 h-10 text-[#D53E0F]" />,
    description: "Government-backed state cloud GPUs (A100 equivalents) allocated to public university students. AI labs made free for community open-source model training.",
    stampText: "DEMANDED",
    sealColor: "text-rose-700 border-rose-700 bg-rose-500/10"
  },
  {
    id: "06",
    title: "ANTI-GHOSTING EMPLOYMENT ACT",
    subtitle: "Recruiter Accountability",
    icon: <MessageSquareCode className="w-10 h-10 text-[#D53E0F]" />,
    description: "Companies must provide a detailed feedback response within 7 working days of any interview. Failure to reply triggers blacklisting on the National Registry.",
    stampText: "APPROVED",
    sealColor: "text-emerald-700 border-emerald-700 bg-emerald-500/10"
  },
  {
    id: "07",
    title: "LEETCODE REGULATION BOARD",
    subtitle: "Dethrone DSA Gatekeeping",
    icon: <ShieldCheck className="w-10 h-10 text-[#D53E0F]" />,
    description: "No company is allowed to run more than 3 interview rounds, test impossible dynamic programming puzzles for CSS positions, or request tree-traversal on whiteboards.",
    stampText: "APPROVED",
    sealColor: "text-emerald-700 border-emerald-700 bg-emerald-500/10"
  }
];

export default function Manifesto() {
  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold">
            OFFICIAL MANIFESTO • LOK SABHA ELECTION '29
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            THE PEOPLE'S DEMANDS
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “Seven resolutions to recompile the developer welfare system of India.”
          </p>
          <p className="max-w-xl mx-auto font-serif text-lg md:text-xl text-[#5E0006]/95 leading-relaxed pt-6 border-t border-[#5E0006]/20 mt-4 dropcap text-left">
            Seven resolutions designed to update the state machine. We declare that code is labor, logic is national wealth, and the digital class shall no longer be gatekept by arbitrary system limits. Read our official mandates below.
          </p>
        </div>

        {/* Demands Grid styled like paper posters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEMANDS.map((demand, idx) => (
            <motion.div
              key={demand.id}
              className="bg-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[4px_4px_0px_#5E0006] relative overflow-hidden group flex flex-col justify-between min-h-[340px] hover:shadow-[8px_8px_0px_#5E0006] transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              {/* Paper overlay grain */}
              <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5" />

              <div>
                {/* ID & Icon */}
                <div className="flex items-start justify-between border-b border-[#5E0006]/20 pb-4 mb-4">
                  <span className="font-mono text-4xl font-black text-[#5E0006]/30 group-hover:text-[#D53E0F] transition-colors duration-300">
                    {demand.id}
                  </span>
                  <div className="p-2 border border-[#5E0006]/20 rounded">
                    {demand.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="font-display font-black text-xl md:text-2xl text-[#5E0006] leading-none uppercase">
                    {demand.title}
                  </h3>
                  <h4 className="font-mono text-xs text-[#9B0F06] font-semibold uppercase tracking-wider">
                    {demand.subtitle}
                  </h4>
                  <p className="font-sans text-sm text-[#5E0006]/80 leading-relaxed pt-2">
                    {demand.description}
                  </p>
                </div>
              </div>

              {/* Rubber Stamp Seal */}
              <div className="flex justify-end pt-6 relative z-10">
                <div className={`border-4 border-dashed rounded px-3 py-1 font-mono text-xs font-black uppercase tracking-widest ${demand.sealColor} transform rotate-[-12deg] group-hover:scale-110 group-hover:rotate-[8deg] transition-all duration-300 select-none`}>
                  {demand.stampText}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Last Mock Card to print custom PR demand */}
          <motion.div
            className="bg-[#5E0006] text-[#EED9B9] border-2 border-[#5E0006] p-6 shadow-[4px_4px_0px_#9B0F06] relative overflow-hidden flex flex-col justify-between min-h-[340px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <div>
              <div className="flex items-start justify-between border-b border-[#EED9B9]/20 pb-4 mb-4">
                <span className="font-mono text-4xl font-black text-[#EED9B9]/30">PR</span>
                <span className="font-mono text-xs bg-[#D53E0F] text-[#EED9B9] px-2 py-0.5 rounded font-bold">OPEN SRC</span>
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-black text-2xl tracking-tight leading-none uppercase">
                  ADD YOUR DEMAND
                </h3>
                <p className="font-sans text-sm text-[#EED9B9]/80 leading-relaxed pt-2">
                  Our manifesto is completely open-source. Have a grievance about Docker Hub limits, YAML indentations, or git rebases? Submit a Pull Request.
                </p>
              </div>
            </div>

            <div className="pt-6">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="w-full text-center block px-4 py-3 bg-[#EED9B9] text-[#5E0006] font-mono text-xs uppercase tracking-wider font-extrabold border border-[#EED9B9] hover:bg-[#D53E0F] hover:text-[#EED9B9] hover:border-[#D53E0F] transition-all duration-300"
              >
                git commit -m "add-demand"
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

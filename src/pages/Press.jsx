import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Newspaper, Quote } from 'lucide-react';

const ARTICLES = [
  {
    title: "MASSIVE PROTEST AGAINST UNPAID INTERNSHIPS SHUTS DOWN TECH CORRIDOR",
    date: "May 25, 2026",
    outlet: "The Daily Compiler",
    headline: "Over 5,000 students march in Bengaluru holding placards reading 'Exposure Doesn't Pay My Landlord'.",
    body: "Tension mounted in the early hours today as thousands of junior frontend developers and engineering students blocked the main avenue of Outer Ring Road. Organized by the Developer Janata Party, the marchers demanded the immediate enactment of the Paid Internship Bill. Convenor Arghya Majumdar addressed the crowd, stating, 'Exposure is a layout property, not a financial instrument. We will compile our grievances into law.'",
    size: "col-span-2"
  },
  {
    title: "PARLIAMENT DEBATES EMOTIONAL COMPENSATION FOR FRIDAY HOTFIXES",
    date: "May 22, 2026",
    outlet: "The Bombay Bugle",
    headline: "Opposition terms the bill 'detrimental to corporate agile delivery velocity'.",
    body: "An intense debate broke out in the Lok Sabha yesterday regarding the proposed Developer Right to Disconnect. DJP representatives argued that late-night Slack notifications are form of digital trespass. Tech industry lobbyists claim that restricting messages after 7 PM would cause severe database drift. A compromise committee has been formed to study coffee subsidies.",
    size: "col-span-1"
  },
  {
    title: "NATIONAL DEBATE ERUPTS OVER GPT SUBSCRIPTION INEQUALITY",
    date: "May 19, 2026",
    outlet: "The Madras Monitor",
    headline: "Is the digital divide widening over the $20 monthly premium barrier?",
    body: "Academics and policy analysts have sounded the alarm over token wealth distribution. DJP's AI Welfare Mission has claimed that students who can only access free AI models face a 40% disadvantage in completing homework compared to peers backed by corporate premium credentials. The party calls for a nationalized GPU cloud.",
    size: "col-span-1"
  },
  {
    title: "DJP PLEDGES FREE CLAUDE KEYS TO ALL ENGINEERING FRESHMEN",
    date: "May 14, 2026",
    outlet: "The Bengal Gazette",
    headline: "DJP Convenor terms the access 'crucial for national engineering literacy'.",
    body: "In a packed press conference in Kolkata, the Developer Janata Party announced plans to distribute Cursor Pro keys to all public technical institutions. Funding is expected to be drawn from a new 2% transaction tax on companies that require more than 4 interview rounds. 'We are investing in national logic assets,' Majumdar told reporters.",
    size: "col-span-2"
  }
];

export default function Press() {
  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold flex items-center justify-center gap-1.5">
            <Newspaper className="w-4 h-4" /> REVOLUTIONARY PUBLIC RELATIONS ARCHIVE
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            PRESS & PROPAGANDA
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “Truth, logic, and compilable statements from our campaign bureaus across India.”
          </p>
        </div>

        {/* Newspaper Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Main Editorial Masthead Banner (Newspaper Frontpage look) */}
          <div className="md:col-span-3 border-double-djp p-6 text-center space-y-4 relative bg-[#EED9B9]">
            <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-10 pointer-events-none" />
            
            <div className="flex justify-between items-center text-xs font-mono text-[#5E0006]/70 border-b border-[#5E0006]/30 pb-2">
              <span>VOL. LXIV // NO. 404</span>
              <span className="font-bold text-lg text-[#5E0006] tracking-widest uppercase">THE DAILY COMPILER</span>
              <span>PRICE: ONE CONSTANT</span>
            </div>
            
            <h2 className="font-display font-black text-3xl md:text-5xl lg:text-6xl text-[#5E0006] uppercase tracking-tighter ink-bleed py-4">
              “CODE IS LABOR. LOGIC IS WEALTH.”
            </h2>
            
            <div className="border-t border-[#5E0006]/30 pt-3 flex justify-between items-center font-mono text-[10px] text-[#5E0006]/60">
              <span>WEATHER: COMPILATION PASSING WITH MINOR WARNINGS</span>
              <span>REPUBLIC OF DEVELOPERS SPECIAL EDITION</span>
            </div>
          </div>

          {/* Articles Loop */}
          {ARTICLES.map((art, idx) => (
            <motion.div
              key={idx}
              className={`bg-[#EED9B9] border border-[#5E0006] p-6 shadow-[4px_4px_0px_#5E0006] relative flex flex-col justify-between hover:shadow-[6px_6px_0px_#5E0006] transition-all duration-300 ${art.size}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
              
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center border-b border-[#5E0006]/10 pb-2 text-[10px] font-mono text-[#9B0F06]">
                  <span className="font-bold uppercase tracking-wider">{art.outlet}</span>
                  <span>{art.date}</span>
                </div>

                <h3 className="font-display font-black text-xl md:text-2xl text-[#5E0006] leading-none uppercase tracking-tight">
                  {art.title}
                </h3>

                {idx === 0 && (
                  <div className="w-full aspect-[21/9] border border-[#5E0006] overflow-hidden my-3 rounded">
                    <img 
                      src="/dev_protest.png" 
                      alt="Protest march" 
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500" 
                    />
                  </div>
                )}

                <p className="font-sans font-bold text-xs text-[#5E0006]/90 border-l-2 border-[#D53E0F] pl-3 py-1">
                  {art.headline}
                </p>

                <div className="font-serif text-sm text-[#5E0006]/80 leading-relaxed space-y-2 columns-1 sm:columns-2 news-columns pt-2 dropcap">
                  <p>{art.body}</p>
                </div>
              </div>

              <div className="border-t border-[#5E0006]/10 pt-4 mt-6 flex justify-end">
                <button className="flex items-center gap-1.5 font-mono text-[10px] text-[#D53E0F] font-bold hover:text-[#5E0006] transition-colors duration-200">
                  <FileText className="w-3.5 h-3.5" /> READ ENTIRE COLUMN
                </button>
              </div>
            </motion.div>
          ))}

          {/* Quote Block Card */}
          <div className="bg-[#5E0006] text-[#EED9B9] p-6 border border-[#5E0006] shadow-[4px_4px_0px_#9B0F06] relative flex flex-col justify-between text-left">
            <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />
            <Quote className="w-8 h-8 text-[#D53E0F] opacity-60" />
            
            <div className="space-y-3 py-4">
              <p className="font-serif italic text-lg leading-relaxed text-[#EED9B9]/90">
                “We built the digital payment portals that collect taxes. We built the logistics loops that deliver food. We built the social networks that power elections. It is time we write the rules.”
              </p>
              <span className="font-mono text-[10px] text-[#D53E0F] font-bold block uppercase tracking-wider">
                — DJP CAMPAIGN STATEMENT, 2026
              </span>
            </div>

            <div className="border-t border-[#EED9B9]/10 pt-3 text-[9px] font-mono text-[#EED9B9]/50">
              PR CODE: PRO-DJP-707 // PUBLIC INTELLIGENCE
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

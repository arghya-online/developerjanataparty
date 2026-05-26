import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Database, HelpCircle, HeartCrack, Clock, Server, GraduationCap, DollarSign, RefreshCw, Coffee, ChevronDown, Landmark } from 'lucide-react';
import { playKeyclack } from '../utils/audio';

const MINISTRIES = [
  {
    name: "Ministry of Prompt Engineering",
    icon: <Terminal className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Standardize natural language programming paradigms across federal agencies. Regulate recursive contexts, temperature settings, and baseline system instructions.",
    budget: "₹245 Crore (mostly Claude API credits)",
    initiatives: [
      "Ban 'As an AI language model' from official government communication.",
      "Provide free system-prompt optimization templates for agricultural planning.",
      "Certify prompt engineers under standard federal tiers (Novice, Wizard, Overlord)."
    ]
  },
  {
    name: "Department of Stack Overflow Affairs",
    icon: <HelpCircle className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Advocate for developers locked out of answers. Re-open closed questions, regulate duplicate tags, and defend the right to copy/paste code.",
    budget: "₹89 Crore (in reputation points)",
    initiatives: [
      "Tax users who close threads without giving a working alternative.",
      "Federal search engine to bypass 'Closed as duplicate' blocks.",
      "Emergency fast-track portal for critical centering-div situations."
    ]
  },
  {
    name: "Ministry of GPU Allocation",
    icon: <Database className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Nationalize compute distribution. Ration A100/H100 clusters to research institutes, startups, and students.",
    budget: "₹6,800 Crore (paid directly to Nvidia)",
    initiatives: [
      "Subsidized cloud computing grids for public university engineering labs.",
      "Introduce 'Compute Ration Cards' for low-income indie hackers.",
      "Tax luxury crypto mining operations to fund AI academic workloads."
    ]
  },
  {
    name: "Bureau of Emotional Debugging",
    icon: <HeartCrack className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Provide emergency psychological support for developers undergoing compiler errors, merge conflicts, and infinite loops.",
    budget: "₹180 Crore (spent on stress balls and chamomile tea)",
    initiatives: [
      "Establish a 24/7 hotline for deployment-induced panic attacks.",
      "Deploy therapeutic support bots to Slack channels showing high exit code frequencies.",
      "Subsidize soundproof screaming rooms in co-working spaces."
    ]
  },
  {
    name: "Ministry of Late Night Deployments",
    icon: <Clock className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Regulate and tax deployments pushed after 5 PM or on Fridays. Protect engineers from weekend-killing releases.",
    budget: "₹120 Crore (mostly pizza subsidies)",
    initiatives: [
      "Fine executives who command hotfixes at 6 PM on Friday night.",
      "Subsidize midnight snacks and emergency cabs for engineers on-call.",
      "Declare Monday morning the official national deployment hour."
    ]
  },
  {
    name: "Department of API Stability",
    icon: <Server className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Monitor and enforce rate limits, CORS stability, and backward compatibility. Prevent breaking updates without documentation.",
    budget: "₹310 Crore",
    initiatives: [
      "Mandatory 6-month warning period before deprecating endpoint methods.",
      "Publicly name and shame companies whose API response codes don't match standard HTTP specs.",
      "Introduce CORS-free zones for non-commercial student tools."
    ]
  },
  {
    name: "National Committee Against Tutorial Hell",
    icon: <GraduationCap className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Rescue engineering students stuck in infinite cycles of copying TODO-list apps. Encourage building real, compiled software.",
    budget: "₹75 Crore",
    initiatives: [
      "Outlaw courses that make students write 'hello world' in 15 different languages without teaching compilers.",
      "Deploy mentors to student channels to guide them to git commit their first landing page.",
      "Fund 'Project First' hackathons where no boilerplate code is permitted."
    ]
  },
  {
    name: "AI Subscription Welfare Board",
    icon: <DollarSign className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Administer the distribution of free and subsidized AI keys to certified developers, ensuring parity between students and tech giants.",
    budget: "₹450 Crore",
    initiatives: [
      "Distribute Cursor AI pro licenses to students completing community projects.",
      "Negotiate group discounts with Anthropic and OpenAI for Indian developer cooperatives.",
      "Subsidize Gemini Advanced keys for local non-profit web builders."
    ]
  },
  {
    name: "Ministry of React State Management",
    icon: <RefreshCw className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Standardize frontend architectures. Regulate props-drilling, inspect context overuse, and advocate for lightweight state libraries.",
    budget: "₹50 Crore",
    initiatives: [
      "Impose fines on projects using Redux when a simple `useState` was sufficient.",
      "Promote Jotai and Zustand as state-mandated utilities.",
      "Banish projects found to have more than 15 nested React Context providers."
    ]
  },
  {
    name: "Department of Coffee Sustainability",
    icon: <Coffee className="w-6 h-6 text-[#EED9B9]" />,
    mandate: "Secure the national supply chain of high-grade caffeine. Assure price controls, beans logistics, and coffee-maker availability in IT parks.",
    budget: "₹550 Crore",
    initiatives: [
      "Ensure filter coffee is declared an essential work amenity under IT building laws.",
      "Subsidize premium espresso machines for early-stage bootstrapped startups.",
      "Mandate free milk alternatives in all software-related company pantries."
    ]
  }
];

export default function Ministries() {
  const [activeIdx, setActiveIdx] = useState(null);

  const toggleMinistry = (idx) => {
    playKeyclack();
    setActiveIdx(activeIdx === idx ? null : idx);
  };

  return (
    <div className="bg-transparent min-h-screen py-16 px-4 md:px-8 relative">
      <div className="absolute inset-0 bg-halftone opacity-[0.1] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#D53E0F] font-bold flex items-center justify-center gap-1.5">
            <Landmark className="w-4 h-4" /> GOVERNMENT DIRECTORY OF THE REPUBLIC OF DEV
          </span>
          <h1 className="font-display font-black text-5xl md:text-8xl text-[#5E0006] uppercase tracking-tighter leading-none ink-bleed">
            THE MINISTRIES
          </h1>
          <p className="font-serif italic text-xl md:text-2xl text-[#9B0F06]">
            “The administrative machinery of the DJP. Fully containerized, load-balanced, and horizontally scalable.”
          </p>
        </div>

        {/* Ministries List */}
        <div className="space-y-4">
          {MINISTRIES.map((min, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <div 
                key={idx} 
                className="bg-[#EED9B9] border-2 border-[#5E0006] hover:border-[#D53E0F] transition-colors duration-300 shadow-[4px_4px_0px_#5E0006] relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-grain mix-blend-multiply opacity-5 pointer-events-none" />

                {/* Collapsible Header */}
                <button 
                  onClick={() => toggleMinistry(idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 relative z-10"
                >
                  <div className="flex items-center space-x-4">
                    <div className="bg-[#5E0006] p-3 text-[#EED9B9] rounded border border-[#9B0F06]">
                      {min.icon}
                    </div>
                    <span className="font-display font-black text-xl md:text-2xl text-[#5E0006] uppercase tracking-tight">
                      {min.name}
                    </span>
                  </div>
                  <ChevronDown className={`w-6 h-6 text-[#5E0006] transition-transform duration-300 ${isOpen ? 'transform rotate-180 text-[#D53E0F]' : ''}`} />
                </button>

                {/* Collapsible Content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-[#5E0006]/20 bg-[#5E0006]/5 relative z-10"
                    >
                      <div className="p-6 space-y-6 text-left">
                        {/* Mandate */}
                        <div className="space-y-2">
                          <span className="font-mono text-[10px] font-bold text-[#D53E0F] uppercase tracking-widest block">FEDERAL MANDATE:</span>
                          <p className="font-serif italic text-lg md:text-xl text-[#5E0006]">
                            "{min.mandate}"
                          </p>
                        </div>

                        {/* Budget */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#5E0006]/10">
                          <div>
                            <span className="font-mono text-[10px] font-bold text-[#D53E0F] uppercase tracking-widest block">ANNUAL BUDGET ALLOCATION:</span>
                            <span className="font-mono text-base font-black text-[#5E0006]">
                              {min.budget}
                            </span>
                          </div>

                          <div>
                            <span className="font-mono text-[10px] font-bold text-[#D53E0F] uppercase tracking-widest block">KEY DIRECTIVES:</span>
                            <ul className="list-decimal pl-4 font-sans text-xs text-[#5E0006]/80 space-y-1.5 pt-1">
                              {min.initiatives.map((item, i) => (
                                <li key={i}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

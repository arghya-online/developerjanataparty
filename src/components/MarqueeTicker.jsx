import React from 'react';

const TICKER_ITEMS = [
  "Breaking: Developers demand free Claude access nationwide.",
  "National Cursor AI subsidy bill introduced in Parliament.",
  "LeetCode declared mentally harmful and unsafe by DJP Party Committee.",
  "DJP promises 15 free GPT prompts per day to every Indian citizen.",
  "Parliament debates emotional damage compensation for 3 AM production hotfixes.",
  "HR Department taxed 100% for ghosting candidates after 3 rounds.",
  "Coffee consumption declared a strategic national resource.",
  "Universal GPU allocation bill enters second reading.",
  "DJP manifesto: The internet runs on exhausted people. We will debug the nation."
];

export default function MarqueeTicker() {
  // Repeat the items a few times to ensure seamless infinite looping
  const repeatedItems = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="bg-[#5E0006] text-[#EED9B9] border-y border-[#9B0F06] py-2 overflow-hidden select-none font-mono text-xs uppercase tracking-widest relative z-40">
      <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
        {repeatedItems.map((text, idx) => (
          <span key={idx} className="mx-8 flex items-center">
            <span className="w-2 h-2 bg-[#D53E0F] inline-block mr-3 rounded-full animate-pulse" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

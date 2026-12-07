import { ActionIconSquares } from './BrandMark'

const NETWORK_NODES = [
  { top: '14%', left: '6%', label: 'AM' },
  { top: '68%', left: '10%', label: 'SK' },
  { top: '22%', left: '22%', label: 'PN' },
  { top: '76%', left: '28%', label: 'RD' },
  { top: '18%', right: '24%', label: 'VK' },
  { top: '72%', right: '20%', label: 'MJ' },
  { top: '20%', right: '7%', label: 'AK' },
  { top: '66%', right: '8%', label: 'NS' },
]

export default function SocialProofBanner({ onOpenTrial }) {
  return (
    <section className="relative slate-green-banner py-14 sm:py-16 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
        viewBox="0 0 1200 280"
        preserveAspectRatio="none"
      >
        <g stroke="#34D399" strokeWidth="1.2">
          <line x1="80" y1="45" x2="260" y2="75" />
          <line x1="260" y1="75" x2="120" y2="205" />
          <line x1="120" y1="205" x2="340" y2="220" />
          <line x1="900" y1="60" x2="1110" y2="55" />
          <line x1="900" y1="60" x2="960" y2="205" />
          <line x1="960" y1="205" x2="1100" y2="190" />
        </g>
      </svg>

      {NETWORK_NODES.map((node, i) => (
        <div
          key={i}
          style={{ top: node.top, left: node.left, right: node.right }}
          className="hidden md:flex absolute w-11 h-11 rounded-full bg-white/5 border border-emerald-400/25 text-emerald-300 font-bold text-xs items-center justify-center backdrop-blur-2xs pointer-events-none animate-soft-float"
        >
          {node.label}
        </div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-7">
        <div className="inline-block bg-white/5 hover:bg-white/10 backdrop-blur-md border border-emerald-400/25 hover:border-emerald-300/50 rounded-2xl px-6 sm:px-10 py-5 shadow-xl transition-all duration-300">
          <h2 className="font-display text-xl sm:text-3xl font-bold text-white leading-snug">
            Automate local business enquiries every day
            <br className="hidden sm:block" /> on{' '}
            <span className="text-emerald-400">WhatChatAI</span>. Ready to get started?
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <ActionIconSquares onClick={onOpenTrial} />
          <div className="text-left leading-tight text-white">
            <div className="text-base sm:text-lg font-extrabold tracking-tight text-amber-300">
              WhatChatAI
            </div>
            <div className="text-xs font-medium text-slate-300 uppercase tracking-wider">
              Web &amp; Mobile Ready
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

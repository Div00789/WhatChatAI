import { Bot, Smartphone, Globe } from 'lucide-react'

export function BrandLogo({ dark = false }) {
  return (
    <a href="#" className="flex items-center gap-2.5 group focus:outline-none">
      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-md shadow-emerald-600/25 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
        <Bot className="w-5 h-5 text-white" strokeWidth={2.3} />
      </div>
      <span
        className={`font-display font-bold text-xl tracking-tight ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        WhatChat<span className="text-emerald-600">AI</span>
      </span>
    </a>
  )
}

export function WebAccessBadge({ onClick, compact = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn-fx inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg border border-slate-700 cursor-pointer ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2'
      }`}
    >
      <Globe className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} text-emerald-400`} />
      <div className="text-left leading-none">
        <div className="text-[8px] uppercase tracking-wider text-slate-300">Access on</div>
        <div className={`${compact ? 'text-[11px]' : 'text-xs'} font-semibold`}>
          WhatChatAI Web
        </div>
      </div>
    </button>
  )
}

export function MobileAccessBadge({ onClick, compact = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn-fx inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg border border-slate-700 cursor-pointer ${
        compact ? 'px-3 py-1.5' : 'px-4 py-2'
      }`}
    >
      <Smartphone className={`${compact ? 'w-4 h-4' : 'w-5 h-5'} text-amber-400`} />
      <div className="text-left leading-none">
        <div className="text-[8px] uppercase tracking-wider text-slate-300">Use on</div>
        <div className={`${compact ? 'text-[11px]' : 'text-xs'} font-semibold`}>
          WhatChatAI App
        </div>
      </div>
    </button>
  )
}

export function ActionIconSquares({ onClick }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onClick}
        aria-label="Open WhatChatAI Web"
        className="btn-fx w-10 h-10 rounded-lg bg-slate-900 hover:bg-emerald-700 border border-slate-800 flex items-center justify-center shadow-md cursor-pointer"
      >
        <Globe className="w-5 h-5 text-emerald-400" />
      </button>
      <button
        type="button"
        onClick={onClick}
        aria-label="Open WhatChatAI Mobile"
        className="btn-fx w-10 h-10 rounded-lg bg-slate-900 hover:bg-emerald-700 border border-slate-800 flex items-center justify-center shadow-md cursor-pointer"
      >
        <Smartphone className="w-5 h-5 text-amber-400" />
      </button>
    </div>
  )
}

export function WhatsAppBadge({ className = 'w-14 h-14' }) {
  return (
    <div
      className={`${className} pulse-green-ring rounded-full bg-[#22C55E] flex items-center justify-center shadow-xl shadow-green-500/35 border-4 border-white`}
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white">
        <path d="M16.004 2.667C8.64 2.667 2.671 8.636 2.671 16c0 2.352.615 4.648 1.783 6.672L2.56 29.333l6.827-1.79A13.28 13.28 0 0 0 16.004 29.333c7.363 0 13.333-5.969 13.333-13.333S23.367 2.667 16.004 2.667zm7.756 18.887c-.329.926-1.911 1.771-2.648 1.882-.683.102-1.547.146-2.496-.156-.576-.183-1.315-.427-2.263-.836-3.982-1.719-6.583-5.736-6.782-6-.198-.265-1.617-2.152-1.617-4.106 0-1.954 1.023-2.915 1.386-3.312.363-.397.792-.496 1.056-.496.264 0 .528.003.759.014.244.012.571-.093.893.681.33.794 1.122 2.747 1.221 2.946.099.198.165.43.033.694-.132.265-.198.43-.396.662-.198.232-.416.518-.594.695-.198.198-.404.413-.173.81.231.397 1.026 1.693 2.203 2.742 1.514 1.35 2.79 1.769 3.186 1.968.396.198.627.165.858-.099.231-.265.99-1.158 1.254-1.555.264-.397.528-.331.891-.198.363.132 2.31 1.091 2.706 1.29.396.198.66.298.759.463.099.166.099.958-.23 1.884z" />
      </svg>
    </div>
  )
}

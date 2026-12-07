import { Play, Bot, CheckCircle2 } from 'lucide-react'
import { WebAccessBadge, MobileAccessBadge } from './BrandMark'

export default function BusinessIdentitySection({ onPlayVideo, onOpenTrial }) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Widescreen Video Card */}
          <div className="lg:col-span-6">
            <div
              onClick={() =>
                onPlayVideo({
                  title: 'WhatChatAI Upgrades Your Business Identity',
                  speaker: 'WhatChatAI Product Overview',
                  summary:
                    'See how verified WhatsApp profiles, automated bot replies, and team inbox tools help your business grow.',
                })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onPlayVideo({
                    title: 'WhatChatAI Upgrades Your Business Identity',
                    speaker: 'WhatChatAI Product Overview',
                    summary:
                      'See how verified WhatsApp profiles, automated bot replies, and team inbox tools help your business grow.',
                  })
                }
              }}
              className="relative rounded-2xl overflow-hidden slate-green-banner aspect-video shadow-xl cursor-pointer group p-5 flex flex-col justify-between border border-slate-800 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="relative z-10 flex items-center gap-2 text-white">
                <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-white/95">
                  Upgrade Your Business Identity with WhatChatAI
                </span>
              </div>

              <div className="relative z-10 flex flex-col items-center justify-center gap-3 my-auto">
                <div className="w-16 h-11 rounded-xl bg-emerald-500 group-hover:bg-emerald-400 group-hover:scale-115 group-hover:ring-4 group-hover:ring-emerald-300/40 flex items-center justify-center shadow-2xl transition-all duration-300">
                  <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur px-3.5 py-1.5 rounded-full border border-emerald-400/25 text-[11px] text-white font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Verified Profile &amp; 24/7 Automated Replies
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[11px] text-slate-300">
                <span>Watch Overview</span>
                <span>WhatChatAI</span>
              </div>
            </div>
          </div>

          {/* Right Copy & Access Badges */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              <span className="text-emerald-600">WhatChatAI</span> Upgrades Your Business Identity
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Elevate every customer conversation with an official WhatsApp Business profile, instant
              automated replies, and seamless team collaboration. Get started with WhatChatAI today!
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <WebAccessBadge onClick={onOpenTrial} />
              <MobileAccessBadge onClick={onOpenTrial} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

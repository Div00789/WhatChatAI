import { Play, Bot } from 'lucide-react'
import { HOW_TO_STEPS } from '../data/landingData'

export default function HowToUseSection({ onPlayVideo }) {
  return (
    <section id="how-to-use" className="sage-section-bg py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            How To Use WhatChatAI WhatsApp Solutions For Business?
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-400 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Steps List */}
          <div className="lg:col-span-6 space-y-4">
            {HOW_TO_STEPS.map((item) => (
              <div
                key={item.step}
                className="text-sm sm:text-[15px] text-slate-800 leading-relaxed p-3 rounded-xl border border-transparent hover:bg-white hover:border-emerald-200 hover:shadow-xs transition-all duration-200 hover:translate-x-1"
              >
                <span className="font-bold text-emerald-700">{item.step}: </span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Right Slate-Emerald Walkthrough Video Card */}
          <div className="lg:col-span-6">
            <div
              onClick={() =>
                onPlayVideo({
                  title: 'WhatChatAI WhatsApp Solutions Walkthrough',
                  speaker: 'Product Demo • Quick Setup Guide',
                  summary:
                    'Watch how to connect your WhatsApp number, configure automated bot replies, and launch broadcasts in WhatChatAI.',
                })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onPlayVideo({
                    title: 'WhatChatAI WhatsApp Solutions Walkthrough',
                    speaker: 'Product Demo • Quick Setup Guide',
                    summary:
                      'Watch how to connect your WhatsApp number, configure automated bot replies, and launch broadcasts in WhatChatAI.',
                  })
                }
              }}
              className="relative rounded-2xl overflow-hidden slate-green-banner shadow-xl border-4 border-white cursor-pointer group aspect-video flex flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              <div className="flex items-center gap-2.5 text-white z-10">
                <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                  <Bot className="w-4 h-4" strokeWidth={2.5} />
                </div>
                <span className="text-xs sm:text-sm font-semibold drop-shadow-xs">
                  WhatChatAI WhatsApp Solutions For Business
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-center my-auto">
                <div className="w-36 sm:w-44 h-44 sm:h-52 rounded-2xl border-4 border-slate-800 bg-white shadow-2xl p-2.5 flex flex-col justify-between transition-transform duration-300 group-hover:scale-105">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                    <span className="text-[10px] font-bold text-slate-800">WhatChatAI</span>
                    <Bot className="w-3 h-3 text-emerald-600" />
                  </div>
                  <div className="space-y-1.5 my-auto">
                    <div className="bg-emerald-50 text-emerald-700 text-[9px] font-semibold px-2 py-1 rounded">
                      ✓ WABA Connected
                    </div>
                    <div className="bg-amber-50 text-amber-700 text-[9px] font-semibold px-2 py-1 rounded">
                      ✓ Auto-Bot Active 24/7
                    </div>
                    <div className="bg-slate-100 text-slate-700 text-[9px] font-semibold px-2 py-1 rounded">
                      ✓ Team Inbox Ready
                    </div>
                  </div>
                  <div className="h-2 w-12 bg-slate-200 rounded-full mx-auto" />
                </div>

                <div className="absolute w-14 h-10 rounded-xl bg-emerald-500 group-hover:bg-emerald-400 group-hover:scale-115 group-hover:ring-4 group-hover:ring-emerald-300/40 flex items-center justify-center shadow-xl transition-all duration-300">
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-300 z-10">
                <span className="bg-black/35 px-2.5 py-1 rounded-md backdrop-blur-2xs">
                  Watch Quick Demo
                </span>
                <span className="bg-black/35 px-2.5 py-1 rounded-md backdrop-blur-2xs">
                  WhatChatAI
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

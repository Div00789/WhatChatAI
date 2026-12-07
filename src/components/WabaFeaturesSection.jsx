import { CheckCheck, Bot, ShoppingBag } from 'lucide-react'
import { WABA_FEATURES } from '../data/landingData'

export default function WabaFeaturesSection() {
  return (
    <section id="waba-features" className="sage-section-bg py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
            WhatChatAI&apos;s WhatsApp Business Account (WABA) Features on WhatChatAI App
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-400 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="fx-phone w-[275px] sm:w-[290px] rounded-[34px] border-[7px] border-slate-900 bg-white shadow-2xl overflow-hidden">
              <div className="h-5 bg-slate-900 flex items-center justify-center">
                <div className="w-14 h-2.5 rounded-full bg-slate-800" />
              </div>

              {/* WABA Top Bar */}
              <div className="bg-slate-900 text-white px-3.5 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold">
                    WC
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-xs font-semibold">
                      WhatChatAI Official
                      <span className="inline-flex w-3.5 h-3.5 rounded-full bg-emerald-400 text-slate-950 items-center justify-center text-[9px] font-bold">
                        ✓
                      </span>
                    </div>
                    <div className="text-[10px] text-emerald-300">Automated WABA Inbox</div>
                  </div>
                </div>
                <ShoppingBag className="w-4 h-4 text-slate-300" />
              </div>

              {/* Chat Canvas */}
              <div className="bg-[#F3F6F4] p-3 space-y-2.5 min-h-[370px]">
                <div className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[9.5px] text-slate-700 text-center">
                  Verified business messaging powered by WhatChatAI.
                </div>

                <div className="max-w-[85%] bg-white rounded-xl rounded-tl-xs p-2.5 shadow-xs text-[11px] text-slate-800">
                  Hi! Can you share your product catalog and business hours?
                  <div className="text-[9px] text-slate-400 text-right mt-0.5">11:02 AM</div>
                </div>

                <div className="ml-auto max-w-[88%] bg-emerald-600 text-white rounded-xl rounded-tr-xs p-2.5 shadow-xs text-[11px]">
                  <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-100 mb-1">
                    <Bot className="w-3 h-3" /> Auto-Reply Flow
                  </div>
                  Welcome! Here is our catalog &amp; timings. Tap an option below:
                  <div className="flex items-center justify-end gap-1 text-[9px] text-emerald-100 mt-1">
                    11:02 AM <CheckCheck className="w-3 h-3 text-amber-300" />
                  </div>
                </div>

                <div className="ml-auto w-[88%] space-y-1">
                  <div className="bg-white hover:bg-emerald-50 rounded-lg py-1.5 px-3 text-center text-[11px] font-semibold text-emerald-700 shadow-2xs border border-slate-200 transition-colors cursor-pointer">
                    View Product Catalog
                  </div>
                  <div className="bg-white hover:bg-emerald-50 rounded-lg py-1.5 px-3 text-center text-[11px] font-semibold text-slate-800 shadow-2xs border border-slate-200 transition-colors cursor-pointer">
                    Talk to Team Member
                  </div>
                </div>

                <div className="max-w-[82%] bg-white rounded-xl p-2.5 shadow-xs text-[11px] text-slate-800">
                  Thanks! Sharing this with our team now.
                </div>
              </div>

              {/* Bottom Input Bar */}
              <div className="bg-slate-100 px-3 py-2 flex items-center gap-2 border-t border-slate-200">
                <div className="flex-1 bg-white rounded-full px-3 py-1 text-[10px] text-slate-400">
                  Type a template or reply...
                </div>
                <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]">
                  ➤
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Feature Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WABA_FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="fx-card bg-white rounded-xl p-5 shadow-xs border border-emerald-100/80 group"
              >
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

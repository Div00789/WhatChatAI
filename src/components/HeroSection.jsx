import { Check, CheckCheck, QrCode, Bot, ArrowRight } from 'lucide-react'
import { HERO_BULLETS } from '../data/landingData'
import { ActionIconSquares, WhatsAppBadge } from './BrandMark'

export default function HeroSection({ onOpenTrial }) {
  return (
    <section className="relative overflow-hidden hero-forest-grid pt-10 pb-14 lg:pt-16 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 leading-[1.1] tracking-tight">
                Get more customers
                <br />
                with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-500 to-emerald-500 animate-gradient-flow">
                  WhatsApp
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl">
                Automate &amp; grow your business on WhatsApp with{' '}
                <span className="text-emerald-600 font-bold">WhatChatAI</span>
              </p>
            </div>

            <ul className="space-y-3 pt-1">
              {HERO_BULLETS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-slate-700 text-sm sm:text-base group transition-transform duration-200 hover:translate-x-1"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 group-hover:bg-emerald-600 group-hover:text-white">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <ActionIconSquares onClick={onOpenTrial} />
              <div className="leading-tight">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Built For Growing Teams
                </div>
                <div className="text-lg font-extrabold text-emerald-600 tracking-tight">
                  24/7 WhatChatAI Bot
                </div>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenTrial}
                className="btn-fx inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-emerald-600/25 cursor-pointer"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#how-to-use"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900 px-5 py-3.5 rounded-full border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50 bg-white transition-all duration-200 hover:-translate-y-0.5"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Right Phone & Bot Mockup */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] pt-2 pb-4 flex justify-center">
              <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-400/15 via-green-300/10 to-amber-300/15 rounded-[40px] blur-2xl pointer-events-none" />

              {/* Smartphone Frame */}
              <div className="fx-phone relative w-[290px] sm:w-[310px] rounded-[34px] border-[7px] border-slate-900 bg-white shadow-2xl overflow-hidden z-10">
                <div className="h-5 bg-slate-900 flex items-center justify-center">
                  <div className="w-16 h-2.5 rounded-full bg-slate-800" />
                </div>

                {/* Chat Header */}
                <div className="px-3.5 py-2.5 bg-white border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-white font-bold text-xs flex items-center justify-center">
                      WC
                    </div>
                    <div>
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-900">
                        WhatChatAI Business
                        <span className="inline-flex w-3.5 h-3.5 rounded-full bg-emerald-500 text-white items-center justify-center text-[9px]">
                          ✓
                        </span>
                      </div>
                      <div className="text-[10px] text-emerald-600 font-medium">
                        Automated Bot Active
                      </div>
                    </div>
                  </div>
                  <Bot className="w-4 h-4 text-emerald-600" />
                </div>

                {/* Chat Thread */}
                <div className="bg-[#F3F6F4] p-3 space-y-2.5 min-h-[345px]">
                  <div className="mx-auto w-fit px-2.5 py-0.5 rounded-full bg-white text-[10px] text-slate-500 font-medium shadow-2xs">
                    Today
                  </div>

                  <div className="max-w-[82%] bg-white rounded-xl rounded-tl-xs px-3 py-2 shadow-xs text-[11px] text-slate-800 border border-slate-100 transition-transform duration-200 hover:scale-[1.02]">
                    Hi! Do you have automated WhatsApp replies and catalog sharing?
                    <div className="text-[9px] text-slate-400 text-right mt-0.5">10:14 AM</div>
                  </div>

                  <div className="ml-auto max-w-[86%] bg-slate-900 text-white rounded-xl rounded-tr-xs px-3 py-2 shadow-sm text-[11px] transition-transform duration-200 hover:scale-[1.02]">
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 mb-0.5">
                      <Bot className="w-3 h-3" /> WhatChatAI Bot
                    </div>
                    Yes! WhatChatAI handles instant replies, catalogs, broadcasts &amp; team chats.
                    <div className="flex items-center justify-end gap-1 text-[9px] text-slate-400 mt-0.5">
                      10:14 AM <CheckCheck className="w-3 h-3 text-emerald-400" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 justify-end">
                    <span className="bg-white border border-slate-200 text-slate-700 text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-2xs">
                      View Features
                    </span>
                    <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-2xs">
                      Start Bot
                    </span>
                  </div>

                  {/* QR Instant Connect Card */}
                  <div className="bg-white rounded-xl p-2.5 shadow-sm border border-slate-200/80 w-[74%]">
                    <div className="text-[10px] font-bold text-slate-800 mb-1">
                      Scan to Chat on WhatChatAI
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2.5 flex items-center justify-center">
                      <QrCode className="w-16 h-16 text-slate-800" strokeWidth={1.6} />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[9px] font-semibold text-emerald-600">
                      <span>Instant Connect</span>
                      <span>Verified ✓</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating WhatsApp Badge */}
              <div className="hidden sm:block absolute left-2 sm:left-4 top-28 z-20 animate-soft-float">
                <WhatsAppBadge className="w-16 h-16" />
              </div>

              {/* Floating Bot Status Card */}
              <div className="hidden sm:block absolute -right-2 bottom-3 z-20 w-44 pointer-events-none">
                <div className="bg-white/95 backdrop-blur rounded-2xl shadow-xl border border-slate-200/80 p-3 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-emerald-400 font-bold text-xs shadow-sm">
                      AI
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Bot Active!</div>
                      <div className="text-[10px] text-emerald-600 font-semibold">
                        Instant Auto-Replies
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-center">
                    <div className="bg-emerald-50 rounded-lg py-1.5 px-1">
                      <div className="text-xs font-extrabold text-emerald-700">24/7</div>
                      <div className="text-[9px] text-slate-500">Always On</div>
                    </div>
                    <div className="bg-amber-50 rounded-lg py-1.5 px-1">
                      <div className="text-xs font-extrabold text-amber-600">WABA</div>
                      <div className="text-[9px] text-slate-500">Ready</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

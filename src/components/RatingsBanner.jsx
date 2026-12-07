import { Star, Bot, ShieldCheck, Zap } from 'lucide-react'
import { PLATFORM_RATINGS } from '../data/landingData'

export default function RatingsBanner() {
  const icons = [Zap, Bot, ShieldCheck]

  return (
    <section className="forest-banner-bg py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left max-w-lg">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              Checkout The Ratings
              <br />
              Across <span className="text-amber-300">WhatChatAI Users</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100 mt-2.5">
              Trusted by growing businesses automating WhatsApp conversations with WhatChatAI
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            {PLATFORM_RATINGS.map((item, idx) => {
              const Icon = icons[idx]
              return (
                <div
                  key={item.label}
                  className="w-24 h-24 rounded-full bg-white shadow-xl flex flex-col items-center justify-center gap-1 transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:ring-4 hover:ring-amber-300/60 cursor-default"
                >
                  <Icon className="w-5 h-5 text-emerald-600" />
                  <div className="flex items-center gap-1 text-xs font-extrabold text-slate-900">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span>{item.score}</span>
                  </div>
                  <span className="text-[9px] font-medium text-slate-500">{item.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

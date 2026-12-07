import { MessageSquareHeart, Bot, TrendingUp, Send, Zap, Headset } from 'lucide-react'
import { WHY_CHOOSE_CARDS } from '../data/landingData'

const ICON_MAP = {
  MessageSquareHeart,
  Bot,
  TrendingUp,
  Send,
  Zap,
  Headset,
}

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Why Choose WhatsApp With WhatChatAI?
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-400 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {WHY_CHOOSE_CARDS.map((card) => {
            const Icon = ICON_MAP[card.icon]
            return (
              <div
                key={card.title}
                className="group relative bg-white rounded-2xl border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.05)] pt-10 pb-7 px-6 text-center transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400/60 hover:shadow-[0_22px_45px_-14px_rgba(15,23,42,0.14)]"
              >
                <div
                  className={`absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-md ring-4 ring-white transition-all duration-300 group-hover:scale-115 group-hover:-translate-y-1 group-hover:rotate-6`}
                >
                  <Icon className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

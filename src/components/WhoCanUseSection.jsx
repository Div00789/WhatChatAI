import {
  Store,
  CalendarCheck,
  Building2,
  GraduationCap,
  UtensilsCrossed,
  Briefcase,
  Bot,
} from 'lucide-react'
import { WHO_CAN_USE_LEFT, WHO_CAN_USE_RIGHT } from '../data/landingData'

const ICON_MAP = {
  Store,
  CalendarCheck,
  Building2,
  GraduationCap,
  UtensilsCrossed,
  Briefcase,
}

export default function WhoCanUseSection() {
  return (
    <section className="bg-slate-50 py-16 lg:py-20 border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Who Can Use WhatChatAI?
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-400 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 3 Use Cases */}
          <div className="lg:col-span-4 space-y-6">
            {WHO_CAN_USE_LEFT.map((item) => {
              const Icon = ICON_MAP[item.icon]
              return (
                <div
                  key={item.title}
                  className="flex lg:flex-row-reverse items-start gap-4 lg:text-right group p-3 rounded-xl transition-all duration-200 hover:bg-white hover:shadow-sm hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-transparent group-hover:scale-110 shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Center Phone Hub Mockup */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="fx-phone relative w-[225px] rounded-[30px] border-[6px] border-slate-900 bg-white shadow-xl p-3.5 space-y-4">
              <div className="w-12 h-2 rounded-full bg-slate-200 mx-auto" />

              <div className="bg-slate-900 text-white rounded-xl p-3 text-center shadow-md">
                <div className="flex items-center justify-center gap-1 text-[10px] font-medium text-emerald-400">
                  <Bot className="w-3 h-3" /> WhatChatAI Hub
                </div>
                <div className="text-xs font-bold leading-snug mt-0.5">
                  Grow your business with WhatChatAI
                </div>
              </div>

              <div className="py-2 flex flex-col items-center gap-3">
                <div className="flex items-center justify-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 border-2 border-white shadow flex items-center justify-center text-emerald-800 font-bold text-xs">
                    Store
                  </div>
                  <div className="w-12 h-12 rounded-full bg-amber-100 border-2 border-white shadow flex items-center justify-center text-amber-800 font-bold text-xs">
                    Clinic
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-indigo-100 border-2 border-white shadow flex items-center justify-center text-indigo-800 font-bold text-xs">
                  Team
                </div>
              </div>

              <div className="text-center text-[10px] font-medium text-slate-500 border-t border-slate-100 pt-2">
                1 Number • Automated Replies
              </div>
            </div>
          </div>

          {/* Right 3 Use Cases */}
          <div className="lg:col-span-4 space-y-6">
            {WHO_CAN_USE_RIGHT.map((item) => {
              const Icon = ICON_MAP[item.icon]
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4 text-left group p-3 rounded-xl transition-all duration-200 hover:bg-white hover:shadow-sm hover:-translate-y-0.5"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-transparent group-hover:scale-110 shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <p className="text-center text-xs sm:text-sm text-slate-500 max-w-3xl mx-auto mt-12">
          Whether you are a solo owner, local store, or growing team, WhatChatAI helps you turn
          everyday WhatsApp enquiries into loyal customers.
        </p>
      </div>
    </section>
  )
}

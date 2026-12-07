import {
  GitBranch,
  ShoppingBag,
  Clock,
  BellRing,
  Users,
  FileText,
  PhoneMissed,
  CalendarClock,
  Smartphone,
} from 'lucide-react'
import { OTHER_FEATURES } from '../data/landingData'

const FEATURE_ICONS = {
  GitBranch,
  ShoppingBag,
  Clock,
  BellRing,
  Users,
  FileText,
  PhoneMissed,
  CalendarClock,
  Smartphone,
}

export default function OtherFeaturesSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            WhatChatAI&apos;s Other Features For Business Communication &amp; Growth
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-400 mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {OTHER_FEATURES.map((item) => {
            const Icon = FEATURE_ICONS[item.icon]
            return (
              <div
                key={item.title}
                className="fx-card group rounded-2xl border border-slate-200/80 bg-white hover:bg-slate-50/80 p-6 text-center space-y-2.5"
              >
                <div
                  className={`w-12 h-12 rounded-2xl border ${item.color} mx-auto flex items-center justify-center shadow-2xs transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                >
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-xs mx-auto">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

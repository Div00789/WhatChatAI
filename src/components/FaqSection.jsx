import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { FAQS } from '../data/landingData'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faqs" className="bg-slate-50 py-16 lg:py-20 border-t border-slate-200/70">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="w-11 h-11 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center mx-auto mb-3 shadow-md">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            WhatChatAI <span className="text-emerald-600">FAQs</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-400 mx-auto mt-2.5 rounded-full" />
        </div>

        <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={faq.question}
                className={`transition-all duration-200 border-l-4 ${
                  isOpen
                    ? 'border-l-emerald-600 bg-emerald-50/35'
                    : 'border-l-transparent hover:border-l-emerald-400 hover:bg-slate-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-slate-800">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed animate-message-pop">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

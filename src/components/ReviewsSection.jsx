import { useState } from 'react'
import { ChevronLeft, ChevronRight, Play, Star } from 'lucide-react'
import { REVIEWS } from '../data/landingData'

export default function ReviewsSection({ onPlayVideo }) {
  const [startIndex, setStartIndex] = useState(0)
  const [showAll, setShowAll] = useState(false)

  const visibleReviews = showAll
    ? REVIEWS
    : [0, 1, 2].map((offset) => REVIEWS[(startIndex + offset) % REVIEWS.length])

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length)
  }

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % REVIEWS.length)
  }

  return (
    <section id="reviews" className="bg-white py-14 lg:py-20 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            WhatChatAI Reviews
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-emerald-600 mt-1.5">
            See how businesses automate WhatsApp with WhatChatAI
          </p>
        </div>

        <div className="relative flex items-center">
          {!showAll && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous reviews"
              className="hidden md:flex w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-emerald-500 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 items-center justify-center shrink-0 mr-3 transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div
            className={`grid grid-cols-1 md:grid-cols-3 ${
              showAll ? 'lg:grid-cols-4' : ''
            } gap-6 flex-1`}
          >
            {visibleReviews.map((review) => (
              <div
                key={review.id}
                className="fx-card bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_28px_rgba(15,23,42,0.05)] p-4 flex flex-col justify-between"
              >
                {/* Video Preview Card Frame */}
                <div
                  onClick={() =>
                    onPlayVideo({
                      title: review.videoTitle,
                      speaker: `${review.name} — ${review.role}`,
                      summary: review.quote,
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      onPlayVideo({
                        title: review.videoTitle,
                        speaker: `${review.name} — ${review.role}`,
                        summary: review.quote,
                      })
                    }
                  }}
                  className={`relative rounded-xl bg-gradient-to-br ${review.tint} p-4 h-48 overflow-hidden cursor-pointer group border border-slate-100`}
                >
                  <div className="inline-flex items-center gap-1.5 bg-slate-900 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    WhatChatAI Story
                  </div>

                  <div className="mt-3 w-[56%] space-y-2">
                    <p className="text-[11px] font-bold text-slate-800 leading-snug">
                      &ldquo;{review.highlight}&rdquo;
                    </p>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-3 h-3 fill-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Mini Phone Silhouette */}
                  <div className="absolute right-3 top-3 bottom-3 w-24 rounded-2xl border-[3px] border-slate-900 bg-white shadow-md flex flex-col items-center justify-center p-2 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-white font-bold text-sm flex items-center justify-center shadow-xs">
                      {review.initials}
                    </div>
                    <span className="mt-2 text-[9px] font-semibold text-slate-600 text-center leading-tight">
                      {review.badge}
                    </span>
                  </div>

                  {/* Play Button Center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-emerald-600/95 group-hover:bg-emerald-500 group-hover:scale-115 group-hover:ring-4 group-hover:ring-emerald-300/50 text-white flex items-center justify-center shadow-lg transition-all duration-300">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>

                  <div className="absolute left-3 right-3 bottom-2.5 bg-slate-900 text-white text-[10px] font-semibold px-2.5 py-1 rounded-md truncate">
                    {review.name} • {review.badge}
                  </div>
                </div>

                {/* Review Text */}
                <div className="pt-4 pb-2 px-1 text-center space-y-2">
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="text-xs font-bold text-slate-900">
                    {review.name}{' '}
                    <span className="font-normal text-slate-500">• {review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {!showAll && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next reviews"
              className="hidden md:flex w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm hover:border-emerald-500 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 items-center justify-center shrink-0 ml-3 transition-all hover:scale-110 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="text-center mt-9">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-fx inline-flex items-center justify-center bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm px-7 py-2.5 rounded-full shadow-md cursor-pointer"
          >
            {showAll ? 'Show Carousel View' : 'Explore More Reviews'}
          </button>
        </div>
      </div>
    </section>
  )
}

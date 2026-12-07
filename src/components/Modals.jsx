import { useState } from 'react'
import { X, Play, CheckCircle2, Bot } from 'lucide-react'

export function VideoModal({ video, onClose }) {
  if (!video) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="animate-message-pop bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-slate-900 text-white px-5 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-sm sm:text-base">{video.title}</h3>
            <p className="text-xs text-emerald-400">{video.speaker}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="aspect-video rounded-xl slate-green-banner flex flex-col items-center justify-center text-white p-6 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-500/25 border border-emerald-400/40 flex items-center justify-center mb-3">
              <Play className="w-7 h-7 fill-white ml-0.5" />
            </div>
            <div className="font-display font-bold text-lg">{video.title}</div>
            <p className="text-xs sm:text-sm text-slate-200 mt-2 max-w-md">{video.summary}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function TrialModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', business: '', phone: '' })

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleClose = () => {
    setSubmitted(false)
    setForm({ name: '', business: '', phone: '' })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="animate-message-pop bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close dialog"
          className="absolute right-4 top-4 p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              You&apos;re All Set!
            </h3>
            <p className="text-sm text-slate-600">
              Thanks, <span className="font-semibold">{form.name}</span>! Your WhatChatAI workspace
              details are ready for <span className="font-semibold">{form.business}</span>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="btn-fx mt-2 bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm px-6 py-2.5 rounded-full cursor-pointer"
            >
              Back to Page
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold tracking-wide">
              <Bot className="w-4 h-4" /> Get Started with WhatChatAI
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Activate Your WhatChatAI Account
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Set up your WhatsApp Business automation and shared team inbox in minutes.
            </p>

            <div className="space-y-3">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
              />
              <input
                type="text"
                required
                placeholder="Business Name"
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            <button
              type="submit"
              className="btn-fx w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold text-sm py-3 rounded-xl shadow-md shadow-emerald-600/20 cursor-pointer"
            >
              Get Started Now
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

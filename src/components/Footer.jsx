import { BrandLogo, WebAccessBadge } from './BrandMark'

export default function Footer({ onOpenTrial }) {
  return (
    <footer className="bg-[#0B1120] text-slate-300 pt-14 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-xs">
              WhatChatAI helps businesses automate WhatsApp conversations, share catalogs, send
              broadcasts, and manage customer support in one place.
            </p>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Important Links</h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-400">
              <li>
                <a href="#about" className="hover:text-emerald-400 transition">
                  About WhatChatAI
                </a>
              </li>
              <li>
                <a href="#waba-features" className="hover:text-emerald-400 transition">
                  WABA Features
                </a>
              </li>
              <li>
                <a href="#how-to-use" className="hover:text-emerald-400 transition">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-emerald-400 transition">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-emerald-400 transition">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">Legal</h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-400">
              <li>
                <a href="#faqs" className="hover:text-emerald-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-emerald-400 transition">
                  Terms &amp; Conditions
                </a>
              </li>
              <li>
                <a href="#faqs" className="hover:text-emerald-400 transition">
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Access */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white">Contact</h3>
            <p className="text-xs sm:text-[13px] text-slate-400">
              Email:{' '}
              <a
                href="mailto:support@whatchatai.com"
                className="text-emerald-400 hover:text-amber-300 transition"
              >
                support@whatchatai.com
              </a>
            </p>
            <div>
              <div className="text-xs font-semibold text-white mb-2">Launch WhatChatAI</div>
              <WebAccessBadge onClick={onOpenTrial} />
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} WhatChatAI. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}

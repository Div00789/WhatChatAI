export default function SmallBusinessSection() {
  return (
    <section id="about" className="relative bg-slate-50 pt-14 pb-16 overflow-hidden border-y border-slate-200/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          Is WhatsApp Good For Small Businesses?
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-amber-400 mx-auto mt-3 mb-6 rounded-full" />
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl mx-auto">
          Yes — WhatsApp is where customers already talk every day, making it a fast and personal
          channel for small and growing businesses. With{' '}
          <span className="font-semibold text-emerald-700">WhatChatAI</span>, you can automate
          replies, welcome new enquiries 24/7, share your catalog, send broadcasts, and organize team
          chats in one simple workspace.
        </p>
      </div>

      {/* Subtle City Skyline Line-Art Silhouette */}
      <svg
        viewBox="0 0 1200 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-16 sm:h-24 text-slate-300/70 mt-4 pointer-events-none select-none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 108H75V58H110V108H130V40H175V108H205V68H245V108H275V28H315V108H355V52H395V108H435V18H485V108H525V62H570V108H610V35H655V108H690V48H735V108H775V22H825V108H865V60H910V108H950V38H995V108H1035V54H1080V108H1120V30H1165V108H1200"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect x="288" y="42" width="14" height="14" stroke="currentColor" strokeWidth="1" />
        <rect x="448" y="34" width="22" height="16" stroke="currentColor" strokeWidth="1" />
        <rect x="788" y="38" width="22" height="18" stroke="currentColor" strokeWidth="1" />
      </svg>
    </section>
  )
}

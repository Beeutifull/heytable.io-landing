const PhoneMockup = () => {
  return (
    <div className="phone-mockup">
      {/* Phone Frame */}
      <div className="relative mx-auto w-[280px] h-[580px] bg-gray-900 rounded-[3rem] p-2 shadow-2xl shadow-black/50">
        {/* Phone Border/Bezel */}
        <div className="absolute inset-0 rounded-[3rem] border border-gray-700"></div>

        {/* Dynamic Island */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-7 bg-black rounded-full z-20"></div>

        {/* Screen */}
        <div className="relative w-full h-full bg-[#0A0A0A] rounded-[2.5rem] overflow-hidden">
          {/* Status Bar */}
          <div className="h-12 bg-[#0A0A0A] flex items-end justify-between px-6 pb-1">
            <span className="text-xs font-medium text-white">9:41</span>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3C6.95 3 3 6.95 3 12c0 1.53.38 2.97 1.04 4.24L3 21l4.76-1.04C9.03 20.62 10.47 21 12 21c5.05 0 9-3.95 9-9s-3.95-9-9-9z" opacity="0.3"/>
                <path d="M1 9l2 2c2.88-2.88 6.79-4 10.5-3.5l1.5-1.5C11 5 6 6 3 9L1 9z"/>
              </svg>
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="10" rx="2" opacity="0.3"/>
                <rect x="3" y="8" width="16" height="8" rx="1" fill="currentColor"/>
              </svg>
            </div>
          </div>

          {/* App Header */}
          <div className="bg-[#141414] px-4 py-3 flex items-center justify-between border-b border-white/10">
            <div>
              <h1 className="font-semibold text-white text-sm">Kafić kod Mare</h1>
              <p className="text-xs text-gray-500">Sto 5</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="relative w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 text-white text-[10px] rounded-full flex items-center justify-center font-medium">2</span>
              </div>
            </div>
          </div>

          {/* App Content */}
          <div className="p-4 space-y-4 bg-[#0A0A0A]">
            {/* Voice Recording Card */}
            <div className="bg-[#141414] rounded-2xl p-5 text-center border border-white/10">
              <p className="text-sm font-medium text-white mb-4">Recite šta želite da naručite</p>

              {/* Mic Button with Pulse Animation */}
              <div className="relative inline-flex items-center justify-center">
                <div className="absolute w-20 h-20 bg-orange-500/20 rounded-full animate-ping"></div>
                <div className="relative w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-4">Pritisnite i govorite</p>
            </div>

            {/* Parsed Order Preview */}
            <div className="bg-[#141414] rounded-2xl p-4 border border-white/10">
              <p className="text-xs text-gray-500 mb-2 italic">"Dva kapućina i jednu čokoladnu tortu"</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <div>
                    <p className="text-sm font-medium text-white">Kapućino</p>
                    <p className="text-xs text-gray-500">2x 200 din</p>
                  </div>
                  <p className="text-sm font-semibold text-white">400 din</p>
                </div>
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium text-white">Čokoladna torta</p>
                    <p className="text-xs text-gray-500">1x 350 din</p>
                  </div>
                  <p className="text-sm font-semibold text-white">350 din</p>
                </div>
              </div>

              {/* Add to cart button */}
              <button className="w-full mt-4 bg-orange-500 text-white py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Dodaj u korpu • 750 din
              </button>
            </div>

            {/* Menu Section Preview */}
            <div>
              <p className="text-sm font-medium text-white mb-2">Ili izaberite iz menija</p>
              <div className="bg-[#141414] rounded-xl p-3 flex items-center justify-between border border-white/10">
                <div>
                  <p className="text-sm font-medium text-white">Espresso</p>
                  <p className="text-xs text-gray-500">150 din</p>
                </div>
                <div className="w-8 h-8 bg-orange-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/50 rounded-full"></div>
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -inset-10 bg-orange-500/20 blur-3xl rounded-full -z-10"></div>
    </div>
  )
}

export default PhoneMockup

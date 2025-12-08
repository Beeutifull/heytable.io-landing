const TabletMockup = () => {
  return (
    <div className="relative">
      {/* Tablet Frame */}
      <div className="relative mx-auto w-[680px] h-[480px] bg-gray-900 rounded-[2rem] p-3 shadow-2xl shadow-black/50">
        {/* Tablet Border */}
        <div className="absolute inset-0 rounded-[2rem] border border-gray-700"></div>

        {/* Camera */}
        <div className="absolute top-1/2 -translate-y-1/2 left-3 w-2 h-2 bg-gray-700 rounded-full"></div>

        {/* Screen */}
        <div className="relative w-full h-full bg-[#0A0A0A] rounded-[1.5rem] overflow-hidden">
          {/* Dashboard Header */}
          <div className="bg-[#141414] px-6 py-4 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-4">
              <h1 className="font-semibold text-white text-lg">
                <span className="text-orange-500">Hey</span>Table
              </h1>
              <span className="text-gray-500 text-sm">Dashboard</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1.5 rounded-lg text-xs font-medium">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                Online
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <span className="text-sm font-medium text-white">KM</span>
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-5 flex gap-5 h-[calc(100%-64px)]">
            {/* Left - Orders List */}
            <div className="flex-1 space-y-3">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-medium">Aktivne narudžbine</h2>
                <span className="text-xs text-gray-500">Danas: 47 narudžbina</span>
              </div>

              {/* Order Card - New */}
              <div className="bg-[#141414] rounded-xl p-4 border border-orange-500/50 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-orange-500"></div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">Sto 5</span>
                      <span className="bg-orange-500/20 text-orange-400 text-xs px-2 py-0.5 rounded-full">Nova</span>
                    </div>
                    <span className="text-gray-500 text-xs">Pre 30 sekundi</span>
                  </div>
                  <span className="text-white font-semibold">750 RSD</span>
                </div>
                <div className="space-y-1 text-sm mb-3">
                  <div className="flex justify-between text-gray-300">
                    <span>2x Kapućino</span>
                    <span className="text-gray-500">400</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>1x Čokoladna torta</span>
                    <span className="text-gray-500">350</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 bg-orange-500 text-white text-xs font-medium py-2 rounded-lg">
                    Prihvati
                  </button>
                  <button className="px-3 bg-white/10 text-gray-400 text-xs py-2 rounded-lg">
                    Odbij
                  </button>
                </div>
              </div>

              {/* Order Card - In Progress */}
              <div className="bg-[#141414] rounded-xl p-4 border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">Sto 3</span>
                      <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-0.5 rounded-full">Priprema</span>
                    </div>
                    <span className="text-gray-500 text-xs">Pre 4 minuta</span>
                  </div>
                  <span className="text-white font-semibold">1,200 RSD</span>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-gray-300">
                    <span>1x Espresso</span>
                    <span className="text-gray-500">150</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>2x Club sendvič</span>
                    <span className="text-gray-500">1,050</span>
                  </div>
                </div>
              </div>

              {/* Order Card - Completed */}
              <div className="bg-[#141414] rounded-xl p-4 border border-white/10 relative overflow-hidden opacity-60">
                <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">Sto 8</span>
                      <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full">Završeno</span>
                    </div>
                    <span className="text-gray-500 text-xs">Pre 12 minuta</span>
                  </div>
                  <span className="text-white font-semibold">450 RSD</span>
                </div>
              </div>
            </div>

            {/* Right - Stats */}
            <div className="w-[200px] space-y-3">
              <div className="bg-[#141414] rounded-xl p-4 border border-white/10">
                <span className="text-gray-500 text-xs">Danas</span>
                <div className="text-2xl font-bold text-white mt-1">24,350</div>
                <span className="text-gray-500 text-xs">RSD promet</span>
              </div>
              <div className="bg-[#141414] rounded-xl p-4 border border-white/10">
                <span className="text-gray-500 text-xs">Aktivni stolovi</span>
                <div className="text-2xl font-bold text-orange-500 mt-1">8/15</div>
              </div>
              <div className="bg-[#141414] rounded-xl p-4 border border-white/10">
                <span className="text-gray-500 text-xs">Prosečno vreme</span>
                <div className="text-2xl font-bold text-white mt-1">2.1s</div>
                <span className="text-gray-500 text-xs">obrada narudžbine</span>
              </div>
              <div className="bg-[#141414] rounded-xl p-4 border border-white/10">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-500 text-xs">Poziv konobara</span>
                </div>
                <span className="text-white font-medium text-sm">Sto 12</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -inset-10 bg-orange-500/10 blur-3xl rounded-full -z-10"></div>
    </div>
  )
}

export default TabletMockup

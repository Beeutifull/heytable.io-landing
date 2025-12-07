import { useState, useEffect } from 'react'
import PhoneMockup from './components/PhoneMockup'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const features = [
    {
      icon: "🎤",
      title: "Glasovna Narudžbina",
      description: "Gosti govore šta žele, AI razume i kreira narudžbinu automatski"
    },
    {
      icon: "⚡",
      title: "Real-time Dashboard",
      description: "Konobari vide narudžbine u trenutku, bez čekanja i zabune"
    },
    {
      icon: "📱",
      title: "QR Kod za Svaki Sto",
      description: "Jednostavno skeniranje, bez instalacije aplikacije"
    },
    {
      icon: "🧠",
      title: "AI koji Razume Srpski",
      description: "Whisper + GPT tehnologija prilagođena našem jeziku"
    }
  ]

  const steps = [
    {
      number: "01",
      title: "Gost Skenira QR",
      description: "Na svakom stolu stoji QR kod koji vodi do vašeg menija"
    },
    {
      number: "02",
      title: "Govori ili Kuca",
      description: "Gost naručuje glasom ili tekstom - kako mu odgovara"
    },
    {
      number: "03",
      title: "AI Obrađuje",
      description: "Naša AI tehnologija pretvara govor u strukturiranu narudžbinu"
    },
    {
      number: "04",
      title: "Konobar Prima",
      description: "Narudžbina stiže na dashboard u realnom vremenu"
    }
  ]

  const pricing = [
    {
      name: "Starter",
      price: "29",
      description: "Za male kafiće",
      features: ["Do 10 stolova", "500 narudžbina/mesec", "Email podrška", "Osnovne statistike"],
      popular: false
    },
    {
      name: "Pro",
      price: "49",
      description: "Najpopularniji izbor",
      features: ["Do 30 stolova", "Neograničene narudžbine", "Prioritetna podrška", "Napredne statistike", "Custom branding"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "99",
      description: "Za lance restorana",
      features: ["Neograničeni stolovi", "Neograničene narudžbine", "24/7 podrška", "API pristup", "Dedicirani account manager"],
      popular: false
    }
  ]

  const faqs = [
    {
      question: "Da li gosti moraju da instaliraju aplikaciju?",
      answer: "Ne! HeyTable radi potpuno u browseru. Gost samo skenira QR kod i može odmah da naručuje - bez instalacije, bez registracije."
    },
    {
      question: "Koliko je tačna glasovna prepoznavanje?",
      answer: "Koristimo OpenAI Whisper, najnapredniju tehnologiju za prepoznavanje govora. Tačnost je preko 95% za srpski jezik, uključujući dijalekte."
    },
    {
      question: "Šta ako gost nema mikrofon?",
      answer: "Gost može i da kuca narudžbinu tekstom. Sistem podržava oba načina naručivanja."
    },
    {
      question: "Kako se postavlja sistem?",
      answer: "Setup traje 15 minuta. Unesete meni, odštampate QR kodove za stolove, i gotovo. Mi vodimo brigu o svemu ostalom."
    },
    {
      question: "Da li mogu da promenim meni u realnom vremenu?",
      answer: "Apsolutno! Možete dodavati, menjati cene, označavati stavke kao nedostupne - sve se ažurira trenutno."
    }
  ]

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      {/* Navbar - Raycast Style */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4">
        <nav className="max-w-5xl mx-auto glass rounded-2xl border border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="text-xl font-bold tracking-tight flex items-center gap-2">
            <span className="text-red-500">Hey</span>Table
          </a>

          {/* Desktop Menu - Center */}
          <div className="hidden md:flex items-center gap-1">
            <a href="#kako-radi" className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5">Kako radi</a>
            <a href="#benefiti" className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5">Benefiti</a>
            <a href="#cene" className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5">Cene</a>
            <a href="#faq" className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-lg hover:bg-white/5">FAQ</a>
          </div>

          {/* Right side - CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="https://app.heytable.io/login" className="text-sm text-gray-400 hover:text-white transition-colors px-3 py-2">
              Prijava
            </a>
            <a href="https://app.heytable.io/register" className="bg-white text-gray-900 hover:bg-gray-100 text-sm font-medium px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Započni Besplatno
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass mt-2 rounded-xl p-4 max-w-5xl mx-auto border border-white/10">
            <div className="flex flex-col gap-1">
              <a href="#kako-radi" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2.5 px-3 rounded-lg hover:bg-white/5">Kako radi</a>
              <a href="#benefiti" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2.5 px-3 rounded-lg hover:bg-white/5">Benefiti</a>
              <a href="#cene" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2.5 px-3 rounded-lg hover:bg-white/5">Cene</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors py-2.5 px-3 rounded-lg hover:bg-white/5">FAQ</a>
              <hr className="border-white/10 my-2" />
              <a href="https://app.heytable.io/login" className="text-gray-300 hover:text-white transition-colors py-2.5 px-3 rounded-lg hover:bg-white/5">Prijava</a>
              <a href="https://app.heytable.io/register" className="bg-white text-gray-900 text-center font-medium py-2.5 rounded-lg mt-2">Započni Besplatno</a>
            </div>
          </div>
        )}
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-12 lg:min-h-[100dvh] lg:flex lg:items-center lg:pt-24">
        {/* Background Glow */}
        <div className="absolute top-1/4 right-1/4 w-[400px] sm:w-[600px] lg:w-[800px] h-[400px] sm:h-[600px] lg:h-[800px] bg-red-500/20 rounded-full blur-[120px] sm:blur-[180px]"></div>
        <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-red-500/10 rounded-full blur-[100px]"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
          {/* Mobile: Phone first, then content */}
          <div className="lg:hidden">
            {/* Phone Mockup - Mobile (with overlapping header effect) */}
            <div className="relative flex justify-center -mt-4 mb-0">
              <div className="relative">
                <PhoneMockup />
                {/* Gradient overlay at bottom for smooth fade into content */}
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-transparent z-10 pointer-events-none"></div>
              </div>
            </div>

            {/* Text content - Mobile */}
            <div className="text-center -mt-24 relative z-20">
              <div className="inline-block glass-light px-3 py-1.5 rounded-full mb-4">
                <span className="text-red-400 text-xs font-medium">🚀 Revolucija u naručivanju</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold mb-4 leading-[1.1] tracking-tight">
                Gosti naručuju <span className="text-red-500">glasom</span>,
                <span> </span>vi dobijate <span className="text-red-500">više vremena</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto mb-6">
                AI-powered sistem za naručivanje koji razume srpski jezik.
                Bez aplikacija, bez čekanja, bez greški.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
                <a href="https://app.heytable.io/register" className="btn-primary">
                  Probaj 14 Dana Besplatno
                </a>
                <a href="#kako-radi" className="btn-secondary">
                  Pogledaj Demo
                </a>
              </div>

              {/* Stats - Mobile */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { value: "95%", label: "Tačnost AI" },
                  { value: "<3s", label: "Vreme obrade" },
                  { value: "0", label: "Instalacija" },
                  { value: "24/7", label: "Podrška" }
                ].map((stat, i) => (
                  <div key={i} className="glass-light p-3 rounded-xl">
                    <div className="text-xl font-bold text-red-500 mb-0.5">{stat.value}</div>
                    <div className="text-gray-400 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop: Side by side layout */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-8 items-center">
            {/* Left side - Text content */}
            <div className="text-left">
              <div className="inline-block glass-light px-4 py-2 rounded-full mb-6">
                <span className="text-red-400 text-sm font-medium">🚀 Revolucija u naručivanju</span>
              </div>

              <h1 className="text-5xl xl:text-6xl font-semibold mb-6 leading-[1.1] tracking-tight">
                Gosti naručuju <span className="text-red-500">glasom</span>,
                <br />vi dobijate <span className="text-red-500">više vremena</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-8">
                AI-powered sistem za naručivanje koji razume srpski jezik.
                Bez aplikacija, bez čekanja, bez greški.
              </p>

              <div className="flex flex-row gap-3 mb-12">
                <a href="https://app.heytable.io/register" className="btn-primary">
                  Probaj 14 Dana Besplatno
                </a>
                <a href="#kako-radi" className="btn-secondary">
                  Pogledaj Demo
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  { value: "95%", label: "Tačnost AI" },
                  { value: "<3s", label: "Vreme obrade" },
                  { value: "0", label: "Instalacija" },
                  { value: "24/7", label: "Podrška" }
                ].map((stat, i) => (
                  <div key={i} className="glass-light p-4 rounded-xl">
                    <div className="text-2xl font-bold text-red-500 mb-0.5">{stat.value}</div>
                    <div className="text-gray-400 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Phone Mockup */}
            <div className="relative flex justify-end">
              <PhoneMockup />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
          <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* How It Works */}
      <section id="kako-radi" className="py-20 sm:py-28 lg:py-32 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-3 tracking-tight">Kako <span className="text-red-500">HeyTable</span> radi?</h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              Četiri jednostavna koraka od skeniranja do narudžbine
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {steps.map((step, i) => (
              <div key={i} className="glass p-6 sm:p-7 rounded-2xl relative group hover:scale-[1.02] transition-transform duration-300">
                <div className="text-5xl sm:text-6xl font-bold text-red-500/10 absolute top-3 right-4">{step.number}</div>
                <div className="relative z-10">
                  <div className="w-10 h-10 sm:w-11 sm:h-11 bg-red-500/20 rounded-lg flex items-center justify-center mb-3">
                    <span className="text-red-500 text-base sm:text-lg font-bold">{step.number}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold mb-1.5">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefiti" className="py-20 sm:py-28 lg:py-32 relative">
        <div className="absolute top-1/2 right-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-red-500/10 rounded-full blur-[80px] sm:blur-[120px]"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-3 tracking-tight">Zašto <span className="text-red-500">HeyTable</span>?</h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              Moderno rešenje za moderne restorane
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
            {features.map((feature, i) => (
              <div key={i} className="glass p-6 sm:p-7 rounded-2xl flex gap-4 items-start hover:border-red-500/30 transition-colors duration-300">
                <div className="text-2xl sm:text-3xl flex-shrink-0">{feature.icon}</div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-1">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="cene" className="py-20 sm:py-28 lg:py-32 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-3 tracking-tight">Transparentne <span className="text-red-500">cene</span></h2>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
              Bez skrivenih troškova. Otkaži kad god želiš.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto pt-4">
            {pricing.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-6 sm:p-8 ${plan.popular ? 'glass border-red-500/50 sm:scale-105 order-first sm:order-none' : 'glass-light'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs font-medium px-4 py-1.5 rounded-full whitespace-nowrap">
                    Najpopularniji
                  </div>
                )}
                <div className="text-center mb-5 sm:mb-6 pt-1">
                  <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-3">{plan.description}</p>
                  <div className="flex items-end justify-center gap-0.5">
                    <span className="text-3xl sm:text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-400 text-sm mb-1">€/mesec</span>
                  </div>
                </div>
                <ul className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2.5">
                      <svg className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://app.heytable.io/register"
                  className={`block text-center py-2.5 rounded-lg font-medium text-sm transition-all ${plan.popular ? 'btn-primary !py-2.5' : 'btn-secondary !py-2.5'}`}
                >
                  Započni Besplatno
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-3 tracking-tight">Česta <span className="text-red-500">pitanja</span></h2>
          </div>

          <div className="max-w-2xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass rounded-xl overflow-hidden">
                <button
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-sm sm:text-base">{faq.question}</span>
                  <svg
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-red-500 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-gray-400 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent"></div>
        <div className="absolute top-1/2 left-1/4 w-[150px] sm:w-[250px] h-[150px] sm:h-[250px] bg-red-500/20 rounded-full blur-[60px] sm:blur-[100px]"></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-14 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-4 tracking-tight">
              Spreman da revolucionišeš<br className="hidden sm:block" />
              <span className="text-red-500"> svoje poslovanje?</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mb-6 max-w-xl mx-auto">
              Pridruži se stotinama restorana koji već koriste HeyTable.
              14 dana besplatno, bez kreditne kartice.
            </p>
            <a href="https://app.heytable.io/register" className="btn-primary">
              Započni Besplatno Danas
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <a href="/" className="text-xl font-bold tracking-tight">
              <span className="text-red-500">Hey</span>Table
            </a>
            <div className="flex items-center gap-4 sm:gap-6 text-gray-400 text-xs sm:text-sm">
              <a href="#" className="hover:text-white transition-colors">Uslovi korišćenja</a>
              <a href="#" className="hover:text-white transition-colors">Privatnost</a>
              <a href="mailto:info@heytable.io" className="hover:text-white transition-colors">Kontakt</a>
            </div>
            <div className="text-gray-500 text-xs sm:text-sm">
              © 2024 HeyTable
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

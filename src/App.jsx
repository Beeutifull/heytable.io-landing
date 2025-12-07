import { useState, useEffect } from 'react'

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
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'py-5'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="/" className="text-2xl font-bold">
            <span className="text-red-500">Hey</span>Table
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#kako-radi" className="text-gray-300 hover:text-white transition-colors">Kako radi</a>
            <a href="#benefiti" className="text-gray-300 hover:text-white transition-colors">Benefiti</a>
            <a href="#cene" className="text-gray-300 hover:text-white transition-colors">Cene</a>
            <a href="#faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="https://app.heytable.io/login" className="text-gray-300 hover:text-white transition-colors">
              Prijava
            </a>
            <a href="https://app.heytable.io/register" className="btn-primary">
              Započni Besplatno
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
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
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden glass mt-2 mx-4 rounded-2xl p-6">
            <div className="flex flex-col gap-4">
              <a href="#kako-radi" className="text-gray-300 hover:text-white transition-colors">Kako radi</a>
              <a href="#benefiti" className="text-gray-300 hover:text-white transition-colors">Benefiti</a>
              <a href="#cene" className="text-gray-300 hover:text-white transition-colors">Cene</a>
              <a href="#faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a>
              <hr className="border-white/10" />
              <a href="https://app.heytable.io/login" className="text-gray-300 hover:text-white transition-colors">Prijava</a>
              <a href="https://app.heytable.io/register" className="btn-primary text-center">Započni Besplatno</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        {/* Background Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-500/20 rounded-full blur-[150px]"></div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-block glass-light px-4 py-2 rounded-full mb-6">
            <span className="text-red-400 text-sm font-medium">🚀 Revolucija u naručivanju</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Gosti naručuju <span className="text-red-500">glasom</span>,<br />
            vi dobijate <span className="text-red-500">više vremena</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10">
            AI-powered sistem za naručivanje koji razume srpski jezik.
            Bez aplikacija, bez čekanja, bez greški.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="https://app.heytable.io/register" className="btn-primary text-lg px-8 py-4">
              Probaj 14 Dana Besplatno
            </a>
            <a href="#kako-radi" className="btn-secondary text-lg px-8 py-4">
              Pogledaj Demo
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: "95%", label: "Tačnost AI" },
              { value: "<3s", label: "Vreme obrade" },
              { value: "0", label: "Instalacija" },
              { value: "24/7", label: "Podrška" }
            ].map((stat, i) => (
              <div key={i} className="glass-light p-6 rounded-2xl">
                <div className="text-3xl md:text-4xl font-bold text-red-500 mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* How It Works */}
      <section id="kako-radi" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Kako <span className="text-red-500">HeyTable</span> radi?</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Četiri jednostavna koraka od skeniranja do narudžbine
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="glass p-8 rounded-3xl relative group hover:scale-105 transition-transform duration-300">
                <div className="text-6xl font-bold text-red-500/20 absolute top-4 right-4">{step.number}</div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-red-500 text-xl font-bold">{step.number}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-gray-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefiti" className="py-24 relative">
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-red-500/10 rounded-full blur-[120px]"></div>

        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Zašto <span className="text-red-500">HeyTable</span>?</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Moderno rešenje za moderne restorane
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {features.map((feature, i) => (
              <div key={i} className="glass p-8 rounded-3xl flex gap-6 items-start hover:border-red-500/30 transition-colors duration-300">
                <div className="text-4xl">{feature.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="cene" className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Transparentne <span className="text-red-500">cene</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Bez skrivenih troškova. Otkaži kad god želiš.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricing.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-3xl p-8 ${plan.popular ? 'glass border-red-500/50 scale-105' : 'glass-light'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-red-500 text-white text-sm font-medium px-4 py-1 rounded-full">
                    Najpopularniji
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-400 mb-2">€/mesec</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://app.heytable.io/register"
                  className={`block text-center py-3 rounded-xl font-medium transition-all ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                >
                  Započni Besplatno
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Česta <span className="text-red-500">pitanja</span></h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="glass rounded-2xl overflow-hidden">
                <button
                  className="w-full p-6 text-left flex items-center justify-between"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium pr-4">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-red-500 flex-shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-transparent"></div>
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-red-500/30 rounded-full blur-[100px]"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="glass rounded-3xl p-12 md:p-16 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Spreman da revolucionišeš<br />
              <span className="text-red-500">svoje poslovanje?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Pridruži se stotinama restorana koji već koriste HeyTable.
              14 dana besplatno, bez kreditne kartice.
            </p>
            <a href="https://app.heytable.io/register" className="btn-primary text-lg px-10 py-4 inline-block">
              Započni Besplatno Danas
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <a href="/" className="text-2xl font-bold">
              <span className="text-red-500">Hey</span>Table
            </a>
            <div className="flex items-center gap-8 text-gray-400 text-sm">
              <a href="#" className="hover:text-white transition-colors">Uslovi korišćenja</a>
              <a href="#" className="hover:text-white transition-colors">Privatnost</a>
              <a href="mailto:info@heytable.io" className="hover:text-white transition-colors">Kontakt</a>
            </div>
            <div className="text-gray-500 text-sm">
              © 2024 HeyTable. Sva prava zadržana.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

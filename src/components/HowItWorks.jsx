import React, { useEffect, useRef } from 'react'

const steps = [
  {
    num: '01',
    title: 'Create your page',
    desc: 'Sign up, fill in your business details, and get your custom JustPayto link in minutes.',
    icon: '🎨',
  },
  {
    num: '02',
    title: 'Share the link',
    desc: 'Send your payment page link via email, Messenger, Viber, or embed it on your website.',
    icon: '🔗',
  },
  {
    num: '03',
    title: 'Customer pays',
    desc: 'Your customer chooses their preferred method — card, e-wallet, bank, or OTC — and pays in seconds.',
    icon: '💳',
  },
  {
    num: '04',
    title: 'Receive funds',
    desc: 'Funds are automatically settled to your bank account or e-wallet on schedule.',
    icon: '🏦',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
    }), { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="how-it-works" ref={ref} className="bg-ink py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Simple setup
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4 text-balance">
            Up and running in<br className="hidden lg:block" />
            <span className="gradient-text">under 10 minutes</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No developer needed. No complex integrations. Just a clean payment page your customers will actually use.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {steps.map((s, i) => (
            <div key={s.num}
              className={`reveal reveal-delay-${i + 1} relative bg-white/[0.04] border border-white/10 rounded-3xl p-7 hover:bg-white/[0.07] transition-colors`}>
              <div className="flex items-start justify-between mb-5">
                <div className="text-4xl">{s.icon}</div>
                <span className="text-xs font-black text-white/20 tabular-nums tracking-wider">{s.num}</span>
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{s.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{s.desc}</p>
              {/* connector */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-3 z-10">
                  <div className="w-6 h-6 rounded-full bg-ink border border-white/10 flex items-center justify-center">
                    <svg className="w-3 h-3 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <a href="https://home.justpay.to/#early-access" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all hover:shadow-2xl hover:shadow-brand/30 group">
            Start for free
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

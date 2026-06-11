import React, { useEffect, useRef } from 'react'

const methods = [
  { name: 'GCash', color: '#017EFA', bg: '#EFF6FF', emoji: '💙' },
  { name: 'Maya', color: '#00AA6C', bg: '#ECFDF5', emoji: '💚' },
  { name: 'GrabPay', color: '#00B14F', bg: '#F0FDF4', emoji: '🟢' },
  { name: 'ShopeePay', color: '#EE4D2D', bg: '#FFF5F5', emoji: '🔴' },
  { name: 'Credit Card', color: '#1E40AF', bg: '#EFF6FF', emoji: '💳' },
  { name: 'Debit Card', color: '#5B21B6', bg: '#F5F3FF', emoji: '💜' },
  { name: 'BPI Online', color: '#DC2626', bg: '#FEF2F2', emoji: '🏦' },
  { name: 'BDO', color: '#1D4ED8', bg: '#EFF6FF', emoji: '🏦' },
  { name: 'UnionBank', color: '#7C3AED', bg: '#F5F3FF', emoji: '🏦' },
  { name: 'QRPH', color: '#0891B2', bg: '#ECFEFF', emoji: '📱' },
  { name: 'Over-the-Counter', color: '#D97706', bg: '#FFFBEB', emoji: '🏪' },
  { name: 'Bank Transfer', color: '#059669', bg: '#ECFDF5', emoji: '🔄' },
]

export default function PaymentMethods() {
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

  const doubled = [...methods, ...methods]

  return (
    <section id="payment-methods" ref={ref} className="bg-surface py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-brand-pale text-brand text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-brand/10 mb-5">
            Accepted payment methods
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-ink leading-tight mb-4 text-balance">
            Payments should be easy.<br className="hidden lg:block" /> Simple. Convenient.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Avoid the hassle of using complicated apps and working with multiple banks. No need to convert your cash to e-money or e-load or e-anything. JustPay.to supports all the popular payment methods in the Philippines — and we're adding more all the time.
          </p>
        </div>

        {/* Ticker */}
        <div className="relative overflow-hidden mb-5" style={{ maskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)' }}>
          <div className="ticker-track gap-3">
            {doubled.map((m, i) => (
              <div key={`${m.name}-${i}`}
                className="flex-shrink-0 flex items-center gap-2.5 bg-white border border-slate-100 rounded-2xl px-5 py-3 shadow-sm">
                <span className="text-xl">{m.emoji}</span>
                <span className="font-semibold text-sm text-slate-700 whitespace-nowrap">{m.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mt-10">
          {methods.map((m, i) => (
            <div key={m.name}
              className={`reveal reveal-delay-${(i % 4) + 1} lift bg-white border border-slate-100 rounded-2xl p-5 flex items-center gap-3 shadow-sm`}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: m.bg }}>
                {m.emoji}
              </div>
              <span className="font-semibold text-sm text-ink leading-tight">{m.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

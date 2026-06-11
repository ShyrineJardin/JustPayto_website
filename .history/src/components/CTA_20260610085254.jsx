import React, { useEffect, useRef } from 'react'

export default function CTA() {
  const ref = useRef(null)
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
    }), { threshold: 0.15 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-white py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="relative bg-ink rounded-4xl overflow-hidden px-8 py-16 lg:py-20 text-center reveal">
          {/* Orbs */}
          <div className="glow-orb w-96 h-96 -top-32 -right-32 opacity-60" />
          <div className="glow-orb w-72 h-72 -bottom-24 -left-24 opacity-40" />
          <div className="absolute inset-0 opacity-[0.04]"
            style={{ backgroundImage: 'radial-gradient(circle, #009cde 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Get started today</p>
            <h2 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-6 text-balance">
              Your payment page<br />
              is <span className="gradient-text">one link away.</span>
            </h2>
            <p className="text-white/50 text-lg max-w-lg mx-auto mb-10 leading-relaxed">
              Join thousands of Filipino businesses already using JustPay.to to collect payments and send payouts — effortlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#"
                className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-bold text-sm px-8 py-4 rounded-xl transition-all hover:shadow-2xl hover:shadow-brand/40 group">
                Create your free page
                <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a href="#"
                className="inline-flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold text-sm px-8 py-4 rounded-xl transition-all">
                Talk to sales
              </a>
            </div>
            <p className="text-white/25 text-xs mt-6">No credit card required · Free to start · BSP-registered</p>
          </div>
        </div>
      </div>
    </section>
  )
}

import React, { useEffect, useRef } from 'react'
import phones from '../assets/phones.png'

const stats = [
  { value: '₱2B+', label: 'Processed monthly' },
  { value: '10K+', label: 'Active merchants' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '10+', label: 'Payment channels' },
]

export default function Hero() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal')
    if (!els) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) } })
    }, { threshold: 0.1 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-ink min-h-screen flex flex-col">
      {/* Background orbs */}
      <div className="glow-orb w-[700px] h-[700px] -top-40 -right-40 opacity-80" />
      <div className="glow-orb w-[500px] h-[500px] bottom-0 -left-20 opacity-40" />

      {/* Dot grid overlay */}
      <div className="absolute inset-0 opacity-[0.06]"
        style={{ backgroundImage: 'radial-gradient(circle, #009cde 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="relative flex-1 max-w-7xl mx-auto w-full px-6 lg:px-10 pt-32 pb-0 flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-0">

        {/* Left */}
        <div className="lg:w-1/2 lg:pr-10 space-y-8 z-10">
          <div className="reveal inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            <span className="text-xs font-semibold text-white/60 tracking-wider uppercase">BSP-registered · PCI DSS Certified</span>
          </div>

          <h1 className="reveal reveal-delay-1 text-5xl lg:text-6xl xl:text-[68px] font-extrabold text-white leading-[1.06] tracking-tight text-balance">
            One link.<br />
            <span className="gradient-text">Every way</span><br />
            to pay.
          </h1>

          <p className="reveal reveal-delay-2 text-lg text-white/55 leading-relaxed max-w-md font-normal">
            JustPay.to is the Philippines' most flexible payment platform.
            Accept payments, collect bills, donate, and send mass payouts — all from a single shareable page.
          </p>

          <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-3">
            <a href="#"
              className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all hover:shadow-2xl hover:shadow-brand/30 group">
              Create your payment page
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm px-7 py-3.5 rounded-xl transition-all">
              See how it works
            </a>
          </div>

          {/* Trust logos row */}
          <div className="reveal reveal-delay-4 flex flex-wrap items-center gap-3 pt-2">
            {['BDO', 'BPI', 'UnionBank', 'GCash', 'Maya', 'GrabPay'].map(b => (
              <span key={b} className="text-xs font-bold text-white/25 tracking-wide uppercase">{b}</span>
            ))}
            <span className="text-xs text-white/20">+ more</span>
          </div>
        </div>

        {/* Right — phone image */}
        <div className="lg:w-1/2 flex justify-center lg:justify-end items-end relative z-10 mt-8 lg:mt-0">
          <img
            src={phones}
            alt="JustPay.to on mobile"
            className="w-full max-w-lg lg:max-w-none lg:w-[110%] xl:w-[120%] object-contain drop-shadow-2xl reveal reveal-delay-2"
            style={{ filter: 'drop-shadow(0 40px 80px rgba(0,156,222,0.2))' }}
          />
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative z-10 border-t border-white/10 bg-white/[0.03] backdrop-blur-sm mt-auto">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label}
              className={`py-7 px-6 ${i < stats.length - 1 ? 'border-r border-white/10' : ''}`}>
              <p className="text-3xl font-extrabold text-white tracking-tight">{s.value}</p>
              <p className="text-sm text-white/40 mt-0.5 font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

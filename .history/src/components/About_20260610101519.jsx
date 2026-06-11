import React, { useEffect, useRef, useState } from 'react'

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    sub: 'Forever free to get started',
    color: 'bg-surface',
    border: 'border-slate-100',
    badge: null,
    features: [
      'Custom JustPay.to payment page',
      'Accept all PH payment methods',
      'Up to ₱50K monthly volume',
      'Basic dashboard & reports',
      'Email support',
    ],
    cta: 'Start for free',
    ctaStyle: 'bg-ink text-white hover:bg-ink-2',
  },
  {
    name: 'Business',
    price: '₱999',
    sub: 'per month',
    color: 'bg-brand',
    border: 'border-brand',
    badge: 'Most popular',
    features: [
      'Everything in Starter',
      'Unlimited monthly volume',
      'Mass payout module',
      'Webhook & API access',
      'Priority support',
      'Custom domain (yoursite.com/pay)',
    ],
    cta: 'Get Business',
    ctaStyle: 'bg-white text-brand hover:bg-brand-pale',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    sub: 'Talk to our team',
    color: 'bg-surface',
    border: 'border-slate-100',
    badge: null,
    features: [
      'Everything in Business',
      'Dedicated account manager',
      'Custom settlement schedules',
      'White-label payment pages',
      'SLA-backed uptime guarantee',
      'Onsite onboarding',
    ],
    cta: 'Contact sales',
    ctaStyle: 'bg-ink text-white hover:bg-ink-2',
  },
]

export default function About() {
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
    <section id="about" ref={ref} className="bg-surface py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14 reveal">
          <div className="inline-flex items-center gap-2 bg-brand-pale text-brand text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-brand/10 mb-5">
            About JustPayto
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-ink leading-tight mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            No hidden fees. Pay only for what you use. Transaction fees vary by payment method.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6 items-start">
          {plans.map((p, i) => (
            <div key={p.name}
              className={`reveal reveal-delay-${i + 1} relative ${p.color} border-2 ${p.border} rounded-3xl p-8 ${p.name === 'Business' ? 'md:-mt-4 md:mb-4 shadow-2xl shadow-brand/20' : ''}`}>
              {p.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-white text-brand text-xs font-bold px-4 py-1 rounded-full border border-brand/20 shadow-sm whitespace-nowrap">
                    {p.badge}
                  </span>
                </div>
              )}
              <div className="mb-6">
                <p className={`text-sm font-bold uppercase tracking-widest mb-3 ${p.name === 'Business' ? 'text-white/70' : 'text-muted'}`}>{p.name}</p>
                <p className={`text-4xl font-extrabold tracking-tight ${p.name === 'Business' ? 'text-white' : 'text-ink'}`}>{p.price}</p>
                <p className={`text-sm mt-1 ${p.name === 'Business' ? 'text-white/60' : 'text-subtle'}`}>{p.sub}</p>
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5">
                    <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${p.name === 'Business' ? 'text-white' : 'text-brand'}`} viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                    </svg>
                    <span className={`text-sm ${p.name === 'Business' ? 'text-white/80' : 'text-slate-600'}`}>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#"
                className={`block w-full text-center font-bold text-sm py-3 rounded-xl transition-colors ${p.ctaStyle}`}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-subtle mt-8 reveal">
          Transaction fees from 1.5% + ₱15. <a href="#" className="text-brand hover:underline">View full fee schedule →</a>
        </p>
      </div>
    </section>
  )
}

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

        
      </div>
    </section>
  )
}

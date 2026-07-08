import React, { useEffect, useRef, useState } from 'react'
import aboutPhoto from '../assets/mockup.png'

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
            Secure. Safe. Regulated.
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Every transaction is protected using SHA-2 and 2048-bit encryption, on AWS and Azure servers, along with the banks' existing infrastructure, to guard against unauthorized transactions. <br /> <br />
            Our PCI-DSS Certification ensures that your transactions are safely transmitted, processed and stored in a secure environment. <br /> <br />
            Transactions are monitored and reported daily to the Anti-Money Laundering Council (AMLC). <br /> <br />
            JustPayto is licensed and regulated by the Bangko Sentral ng Pilipinas (BSP).
          </p>
        </div>

        <div className="flex justify-center reveal">
          <img
            src={aboutPhoto}
            alt="About JustPayto"
            className="w-full max-w-2xl h-auto object-contain"
          />
        </div>

      </div>
    </section>
  )
}

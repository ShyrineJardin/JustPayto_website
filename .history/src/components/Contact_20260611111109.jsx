import React, { useEffect, useRef } from 'react'
import contactPhoto from '../assets/contact-photo.png'

export default function Contact() {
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

  const contacts = [
    {
      label: 'Customer Support',
      desc: 'Questions about JustPayto or your account?',
      email: 'hello@justpay.to',
      phone: '(632) 8636 7546',
    },
    {
      label: 'Business & Partnerships',
      desc: 'Interested in a payment solution or partnering with us?',
      email: 'hello@justpay.to',
      phone: '(632) 8636 7546',
    },
    {
      label: 'Press & Media',
      desc: 'Looking to do a story about JustPayto?',
      email: 'info@justpay.to',
      phone: '(632) 8636 7546',
    },
  ]

  return (
    <section id='contact' ref={ref} className="bg-white py-16 lg:py-24">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="relative bg-ink rounded-4xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 reveal">

          <div className="px-8 py-12 lg:px-10 lg:py-14 flex flex-col justify-center">
            <h2 className="text-4xl font-extrabold text-white mb-2 leading-tight">Contact Us.</h2>
            <p className="text-white/40 text-sm mb-8 leading-relaxed">
              We'd love to hear from you. Reach out to the right team below.
            </p>

            <div className="space-y-6">
              {contacts.map((c, i) => (
                <div key={i} className={`pb-6 ${i < contacts.length - 1 ? 'border-b border-white/[0.07]' : ''}`}>
                  <p className="text-white text-sm font-bold mb-1 tracking-wide">{c.label}</p>
                  <p className="text-white/40 text-xs mb-2 leading-relaxed">{c.desc}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <a href={`mailto:${c.email}`} className="text-brand text-xs font-semibold hover:underline">{c.email}</a>
                    <span className="text-white/20 text-xs">·</span>
                    <a href={`tel:+${c.phone.replace(/\D/g,'')}`} className="text-brand text-xs font-semibold hover:underline">{c.phone}</a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social icons */}
            <div className="flex gap-2 mt-6">
              {[
                  { label: 'f',  href: 'https://facebook.com/justpayto' },
                  { label: '𝕏',  href: 'https://x.com/justpayto' },
                  { label: 'ig', href: 'https://instagram.com/justpayto' },
                  { label: 'in', href: 'https://linkedin.com/company/justpayto' },
                ].map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white text-xs font-bold transition-all">
                    {s.label}
                  </a>
                ))}
            </div>
          </div>

          <div className="relative min-h-72 lg:min-h-0 overflow-hidden">
            <img
              src={contactPhoto}
              alt="Get in touch with JustPayto"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            {/* Gradient overlay so text is readable if needed */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute top-6 left-6">
              <span className="bg-brand/20 text-brand text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-brand/30">
                Get in touch
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
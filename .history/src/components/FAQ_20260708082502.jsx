import React, { useState, useEffect, useRef } from 'react'

const faqs = [
  { q: 'What is JUSTPAYTO?', a: "JUSTPAYTO is an online payment solution that allows you to make and receive payments or to send and receive money from family, friends or customers. The great thing about JUSTPAYTO is that your money goes straight to your bank account for very little fees. What’s even better is you get to customize your payment page to accommodate your personal liking or your business’ branding.." },
  { q: 'Can I use JUSTPAYTO on my mobile device?', a: 'Yes! JUSTPAYTO is mobile friendly and can be opened from any mobile browser of your choice. However, for the best experience, use Google Chrome and make sure to enable the cookies.' },
  { q: 'How can I contact JUSTPAYTO for questions and assistance?', a: 'For inquiries or assistance, send an email to hello@justpay.to or feel free to chat with us on our site via Messenger with your Facebook Account.' },
  { q: 'Is it free to create a JUSTPAYTO Payment Page?', a: 'Yes! Creating your own JUSTPAYTO Payment Page is free to do. A pre-requisite for the page though is having your own depository account.' },
  { q: 'What countries does JUSTPAYTO support?', a: 'The JUSTPAYTO innovation is starting with the Philippines and will soon add other countries to serve.' },
  { q: 'How many JUSTPAYTO accounts can I have?', a: 'Each JUSTPAYTO account is linked to a specific bank account/depository account and email address. You may set up as many JUSTPAYTO accounts as you like, as long as you have separate bank/depository accounts and email addresses.' },
]

function Item({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border rounded-2xl overflow-hidden transition-colors ${open ? 'border-brand/30 bg-brand-pale/30' : 'border-slate-100 bg-white'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 group">
        <span className={`font-semibold text-sm leading-snug transition-colors ${open ? 'text-brand' : 'text-ink group-hover:text-brand'}`}>{q}</span>
        <div className={`w-7 h-7 rounded-full border flex-shrink-0 flex items-center justify-center transition-all ${open ? 'bg-brand border-brand rotate-45' : 'border-slate-200'}`}>
          <svg className={`w-3 h-3 transition-colors ${open ? 'text-white' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </div>
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="text-sm text-muted leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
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
    <section id="faq" ref={ref} className="bg-surface py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12 reveal">
          <div className="inline-flex items-center gap-2 bg-brand-pale text-brand text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full border border-brand/10 mb-5">
            FAQ
          </div>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-ink leading-tight mb-4">Common questions</h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className={`reveal reveal-delay-${(i % 3) + 1}`}>
              <Item q={f.q} a={f.a} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <a href="https://help.justpay.to/faqs" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white font-bold text-sm px-7 py-3.5 rounded-xl transition-all hover:shadow-2xl hover:shadow-brand/30 group">
            Read more FAQs
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

import React, { useState, useEffect } from 'react'
import logo from '../assets/logo.png'

const links = ['Features', 'How It Works', 'FAQ', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm shadow-slate-100/60'
        : 'bg-transparent'
    }`}>
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="/" className="flex-shrink-0">
          <img src={logo} alt="JustPayto" className="lg:h-6 w-auto h-5" />
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map(l => (
            <li key={l}>
              <a href={`/#${l.toLowerCase().replace(/\s+/g, '-')}`}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-brand rounded-lg hover:bg-brand-pale transition-colors">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a href="https://home.justpay.to/#log-in" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-slate-600 hover:text-brand transition-colors px-3 py-2">
            Log in
          </a>
          <a href="https://home.justpay.to/#early-access" target="_blank" rel="noopener noreferrer" className="bg-brand hover:bg-brand-dark text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all hover:shadow-lg hover:shadow-brand/20">
            Get early access
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden w-9 h-9 flex flex-col justify-center items-center gap-1.5">
          <span className={`block w-5 h-0.5 bg-slate-700 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-slate-700 transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-slate-700 transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-6 py-5 space-y-1">
          {links.map(l => (
            <a key={l} href={`/#${l.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-brand rounded-lg hover:bg-brand-pale">
              {l}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <a href="https://home.justpay.to/#log-in" target="_blank" rel="noopener noreferrer" className="text-center text-sm font-semibold text-slate-600 py-2">Log in</a>
            <a href="https://home.justpay.to/#early-access" target="_blank" rel="noopener noreferrer" className="text-center bg-brand text-white text-sm font-bold py-2.5 rounded-xl">Get early access</a>
          </div>
        </div>
      )}
    </header>
  )
}

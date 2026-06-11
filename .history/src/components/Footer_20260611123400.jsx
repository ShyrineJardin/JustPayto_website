import React from 'react'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

          {/* Brand */}
          <div>
            <img src={logo} alt="JustPayto" className="h-7 w-auto mb-4" />
            <p className="text-sm text-white/40 leading-relaxed max-w-xs mb-4">
              JustPayto is one of the Philippines' most flexible payment platforms.. Secure, fast, and built for Filipinos.
            </p>
            <div className="flex flex-wrap gap-2">
              {['PCI DSS', 'BSP Reg.', 'SSL 256-bit'].map(b => (
                <span key={b} className="text-[10px] font-bold text-white/30 border border-white/10 rounded px-2 py-0.5 uppercase tracking-wide">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Socials + copyright */}
          <div className="flex flex-col items-start sm:items-end gap-3">
            <div className="flex gap-4">
              {[
                { label: 'Twitter / X', href: 'https://x.com/justpayto' },
                { label: 'Facebook', href: 'https://www.facebook.com/JPTph#' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/company/justpayto' }
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="text-xs text-white/25 hover:text-white/50 transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
            <p className="text-xs text-white/25">© {new Date().getFullYear()} JustPayto, Inc. All rights reserved.</p>
          </div>

        </div>
      </div>
    </footer>
  )
}
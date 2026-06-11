import React from 'react'
import logo from '../assets/logo.png'

const STATS = [
  { num: '2M+',  label: 'Transactions monthly' },
  { num: '₱50B+', label: 'Processed to date' },
  { num: '99.9%', label: 'Uptime SLA' },
]

const SOCIALS = [
  { label: 'Twitter / X', href: '#', display: '𝕏' },
  { label: 'Facebook',    href: '#', display: 'f' },
  { label: 'LinkedIn',    href: '#', display: 'in' },
]

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-14">

        {/* Top — brand + socials */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8 mb-10">
          <div>
            <img src={logo} alt="JustPayto" className="h-7 w-auto mb-4" />
            <p className="text-sm text-white/40 leading-relaxed max-w-xs mb-5">
              The Philippines' most flexible digital payment and payout platform.
              Secure, fast, and built for Filipinos.
            </p>
            <div className="flex flex-wrap gap-2">
              {['PCI DSS', 'BSP Reg.', 'SSL 256-bit'].map(b => (
                <span key={b} className="text-[10px] font-bold text-white/30 border border-white/10 rounded px-2 py-0.5 uppercase tracking-wide">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Social icons */}
          <div className="flex gap-2.5">
            {SOCIALS.map(({ label, href, display }) => (
              
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-white/40 hover:text-white/80 hover:border-white/25 hover:bg-white/5 transition-all text-sm font-bold"
              >
                {display}
              </a>
            ))}
          </div>
        </div>

        {/* Mid — trust stats */}
        <div className="grid grid-cols-3 gap-3 mb-10">
          {STATS.map(({ num, label }) => (
            <div key={label} className="bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-4">
              <p className="text-[22px] font-extrabold text-white tracking-tight leading-none mb-1">{num}</p>
              <p className="text-[11px] font-semibold text-white/35 uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-white/25">© {new Date().getFullYear()} JustPayto, Inc. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Contact'].map(l => (
              <a key={l} href="#" className="text-xs text-white/25 hover:text-white/55 transition-colors">{l}</a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
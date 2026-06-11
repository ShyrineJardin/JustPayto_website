import React from 'react'
import logo from '../assets/logo.png'

const nav = {
  Product: ['Features', 'Payment Methods', 'Pricing', 'API Docs', 'Changelog'],
  Company: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Security', 'Cookie Policy'],
  Support: ['Help Center', 'Developer Docs', 'Status Page', 'Community'],
}

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <img src={logo} alt="JustPay.to" className="h-7 w-auto mb-4 brightness-0 invert" />
            <p className="text-sm text-white/40 leading-relaxed max-w-xs mb-5">
              The Philippines' most flexible digital payment and payout platform. Secure, fast, and built for Filipinos.
            </p>
            <div className="flex flex-wrap gap-2">
              {['PCI DSS', 'BSP Reg.', 'SSL 256-bit'].map(b => (
                <span key={b} className="text-[10px] font-bold text-white/30 border border-white/10 rounded px-2 py-0.5 uppercase tracking-wide">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(nav).map(([title, links]) => (
            <div key={title}>
              <p className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4">{title}</p>
              <ul className="space-y-2.5">
                {links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/35 hover:text-white/70 transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/25">© {new Date().getFullYear()} JustPayto, Inc. All rights reserved.</p>
          <div className="flex gap-4">
            {['Twitter / X', 'Facebook', 'LinkedIn'].map(s => (
              <a key={s} href="#" className="text-xs text-white/25 hover:text-white/50 transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

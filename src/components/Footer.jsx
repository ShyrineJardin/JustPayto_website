import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          {/* Brand */}
          <div>
            <img src={logo} alt="JustPayto" className="h-7 w-auto mb-4" />
            <p className="text-sm text-white/40 leading-relaxed mb-4">
             Simplify how you send and receive money. 
            </p>
            <div className="flex flex-wrap gap-2">
              {['PCI DSS', 'BSP Reg.', 'SSL 256-bit'].map(b => (
                <span key={b} className="text-[10px] font-bold text-white/30 border border-white/10 rounded px-2 py-0.5 uppercase tracking-wide">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy-policy" className="text-sm text-white/40 hover:text-brand transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="text-sm text-white/40 hover:text-brand transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">Follow Us</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Twitter / X', href: 'https://x.com/justpayto' },
                { label: 'Facebook', href: 'https://www.facebook.com/JPTph#' },
                { label: 'LinkedIn', href: 'https://www.linkedin.com/company/justpayto' }
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/40 hover:text-brand transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wide">Contact</h3>
            <ul className="space-y-2">
              <li className="text-sm text-white/40">
                Email: support@justpayto.com
              </li>
              <li className="text-sm text-white/40">
                Unit 814 West Tektite Tower, Philippine Stock Exchange Center, Exchange Road, Ortigas Center, Pasig City 1610
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-white/25">© {new Date().getFullYear()} JustPayto, Inc. All rights reserved.</p>
          <p className="text-xs text-white/25">
            Registered with Bangko Sentral ng Pilipinas (BSP)
          </p>
        </div>

      </div>
    </footer>
  )
}
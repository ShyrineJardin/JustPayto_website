import React from 'react'

export default function CtaFooter() {
  return (
    <>
      {/* CTA Section */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-[#009cde] to-[#007ab8] rounded-3xl px-8 py-16 relative overflow-hidden">
            {/* bg decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative">
              <h2 className="text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
                Ready to simplify<br />your payments?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                Join thousands of Philippine businesses using JustPay.to to collect and send money — effortlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="#"
                  className="bg-white text-[#009cde] font-bold px-8 py-3.5 rounded-full hover:bg-gray-50 transition-colors text-sm"
                >
                  Get Early Access →
                </a>
                <a
                  href="#"
                  className="border border-white/40 text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/10 transition-colors text-sm"
                >
                  Contact Sales
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
            <div className="max-w-xs">
              <div className="flex items-center gap-0.5 mb-3">
                <span className="text-xl font-black text-white">JUSTPAY</span>
                <span className="text-xl font-black text-white">.TO</span>
                <span className="text-xl font-black text-[#009cde]">/</span>
              </div>
              <p className="text-sm leading-relaxed">
                Secure digital payments for Philippine businesses and consumers. PCI DSS Certified.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              {[
                { title: 'Product', links: ['Features', 'Payment Methods', 'Pricing', 'API Docs'] },
                { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Contact'] },
                { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Security'] },
              ].map(col => (
                <div key={col.title}>
                  <p className="text-white font-semibold mb-3">{col.title}</p>
                  <ul className="space-y-2">
                    {col.links.map(l => (
                      <li key={l}>
                        <a href="#" className="hover:text-[#009cde] transition-colors">{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
            <p>© {new Date().getFullYear()} JustPayto, Inc. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="bg-gray-800 px-2 py-1 rounded text-[10px] font-semibold">PCI DSS</span>
              <span className="bg-gray-800 px-2 py-1 rounded text-[10px] font-semibold">SSL SECURE</span>
              <span className="bg-gray-800 px-2 py-1 rounded text-[10px] font-semibold">BSP REGISTERED</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

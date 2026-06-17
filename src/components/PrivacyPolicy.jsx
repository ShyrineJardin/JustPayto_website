import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function PrivacyPolicy() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      
      <main className="bg-ink text-white">
        {/* Header */}
        <div className="bg-gradient-to-b from-ink to-ink-2 border-b border-white/5">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 pt-28 pb-10">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-lg text-white/60">
              Your privacy is important to us. Learn how JustPayto collects, uses, and protects your personal information.
            </p>
            <p className="text-sm text-white/40 mt-6">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16">
          
          {/* Section 1 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">1. Introduction</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              JustPayto, Inc. ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
            </p>
            <p className="text-white/70 leading-relaxed">
              Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">2. Information We Collect</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-white/90 mb-2">Personal Information</h3>
                <p className="text-white/70 leading-relaxed">
                  We collect information you provide directly, such as when you create an account, make a transaction, or contact us. This may include your name, email address, phone number, payment information, and transaction history.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white/90 mb-2">Automatically Collected Information</h3>
                <p className="text-white/70 leading-relaxed">
                  We automatically collect certain information about your device and how you interact with our services, including IP address, browser type, operating system, and browsing patterns.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white/90 mb-2">Cookies and Tracking Technologies</h3>
                <p className="text-white/70 leading-relaxed">
                  We use cookies, pixels, and similar technologies to track your activity and enhance your experience. You can control cookie settings through your browser preferences.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">3. How We Use Your Information</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>To process and complete your transactions securely</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>To send you service-related announcements and updates</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>To respond to your inquiries and provide customer support</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>To improve our services and develop new features</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>To comply with legal obligations and prevent fraud</span>
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">4. Data Security</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              We implement industry-standard security measures, including 256-bit SSL encryption, PCI DSS compliance, and regular security audits to protect your personal and financial information.
            </p>
            <p className="text-white/70 leading-relaxed">
              While we strive to protect your data, no method of transmission over the Internet is 100% secure. We cannot guarantee absolute security of your information.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">5. Data Sharing and Disclosure</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              We do not sell, trade, or rent your personal information to third parties. We may share your information with:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Service providers who assist us in operating our platform</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Financial institutions and payment processors</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Law enforcement or regulatory authorities as required by law</span>
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">6. Your Rights and Choices</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Access and review your personal information</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Request correction of inaccurate data</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Request deletion of your data (subject to legal requirements)</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Opt-out of marketing communications</span>
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">7. Contact Us</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <div className="bg-ink-2 border border-white/10 rounded-lg p-6">
              <p className="text-white/70">
                <span className="text-white font-semibold">Email:</span> hello@justpay.to
              </p>
              <p className="text-white/70 mt-2">
                <span className="text-white font-semibold">Address:</span> JustPayto Philippines Corporation <br/><br/>
                Unit 814 West Tektite Tower, Philippine Stock Exchange Center, Exchange Road, Ortigas Center, Pasig City 1610
              </p>
            </div>
          </section>

          {/* Back Link */}
          <div className="mt-16 pt-8 border-t border-white/10">
            <Link to="/" className="inline-flex items-center gap-2 text-brand hover:text-brand-mid transition-colors">
              <span>←</span>
              <span>Back to Home</span>
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function TermsConditions() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      
      <main className="bg-ink text-white">
        {/* Header */}
        <div className="bg-gradient-to-b from-ink to-ink-2 border-b border-white/5">
          <div className="max-w-4xl mx-auto px-6 lg:px-10 py-20">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Terms & Conditions</h1>
            <p className="text-lg text-white/60">
              ACCOUNT HOLDERS (Payee/Recipients/Merchants)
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
            <h2 className="text-2xl font-bold mb-4 text-brand">About our Terms of Service</h2>
            <p className="text-white/70 leading-relaxed">
              Welcome to JUSTPAYTO. We developed a money transfer service (the “JUSTPAYTO Payments”) to make it easy for you to accept credit and debit card payments, bank-to-bank fund transfer, over-the-counter cash deposits online from your family, friends, and customers so you can focus on your own product or service. <br/><br/>We have tried to draft these Recipient Terms of Service to be readable, but should you have any questions or concerns or would simply like to better understand how we do things at JUSTPAYTO, please do not hesitate to contact us at info JUSTPAYTO. Below is a quick description of the sections in this Agreement, but there are important details in the whole document, so you should read it.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">The JUSTPAYTO Services</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              We provide you with software and service to process your online payments; we will respect and protect your privacy, data and personal information. You run your business, service customer, protect customer’ data, report & pay taxes, and observe all laws, rules, and regulations. JUSTPAYTO may offer other services to you that may be subject to additional or different terms.


            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Modify or copy the materials</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Use the materials for any commercial purpose or for any public display</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Attempt to decompile or reverse engineer any software contained on our platform</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Remove any copyright or other proprietary notations from the materials</span>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <span className="text-brand font-bold mt-1">•</span>
                <span>Transfer the materials to another person or "mirror" the materials on any other server</span>
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">3. Disclaimer</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              The materials on JustPayto's website are provided on an 'as is' basis. JustPayto makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
            <p className="text-white/70 leading-relaxed">
              Further, JustPayto does not warrant or make any representations concerning the accuracy, likely results, or reliability of the use of the materials on its Internet web site or otherwise relating to such materials or on any sites linked to this site.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">4. Limitations</h2>
            <p className="text-white/70 leading-relaxed">
              In no event shall JustPayto or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on JustPayto's Internet site, even if JustPayto or a JustPayto authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">5. Accuracy of Materials</h2>
            <p className="text-white/70 leading-relaxed">
              The materials appearing on JustPayto's website could include technical, typographical, or photographic errors. JustPayto does not warrant that any of the materials on its website are accurate, complete, or current. JustPayto may make changes to the materials contained on its website at any time without notice.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">6. Links</h2>
            <p className="text-white/70 leading-relaxed">
              JustPayto has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by JustPayto of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">7. Modifications</h2>
            <p className="text-white/70 leading-relaxed">
              JustPayto may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">8. Governing Law</h2>
            <p className="text-white/70 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of the Republic of the Philippines, and you irrevocably submit to the exclusive jurisdiction of the courts in this location.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">9. Transaction Terms</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-white/90 mb-2">Account Responsibility</h3>
                <p className="text-white/70 leading-relaxed">
                  You are responsible for maintaining the confidentiality of your account information and password. You agree to accept responsibility for all activities that occur under your account.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white/90 mb-2">Transaction Accuracy</h3>
                <p className="text-white/70 leading-relaxed">
                  You agree to provide accurate and complete information for all transactions. JustPayto is not liable for transactions made with incorrect information provided by you.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white/90 mb-2">Prohibited Activities</h3>
                <p className="text-white/70 leading-relaxed">
                  You agree not to use JustPayto for any illegal activities, fraud, money laundering, or any other activity that violates applicable laws and regulations.
                </p>
              </div>
            </div>
          </section>

          {/* Section 10 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">10. Contact Us</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              If you have any questions about these Terms and Conditions, please contact us at:
            </p>
            <div className="bg-ink-2 border border-white/10 rounded-lg p-6">
              <p className="text-white/70">
                <span className="text-white font-semibold">Email:</span> support@justpayto.com
              </p>
              <p className="text-white/70 mt-2">
                <span className="text-white font-semibold">Address:</span> JustPayto, Inc., Philippines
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

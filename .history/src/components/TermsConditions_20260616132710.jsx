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
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">Registering for JUSTPAYTO</h2>
            <p className="text-white/70 leading-relaxed mb-4">
              To create a JUSTPAYTO Account, you need to provide us with a unique username and basic information. Your username will be your personalized “payment address”, your JUSTPAYTO URL. You provide us with basic information about you; we will seek to verify your information (we may work with banks or third parties to do so) and approve your account unless deemed risky (by us, the banks, or our payment processors). You give us permission to do all this, and to periodically update the information or we otherwise must decline to offer JUSTPAYTO Services to you. There are some prohibited activities for which you may not use the JUSTPAYTO Services.
            </p>
            <p className="text-white/70 leading-relaxed">
                Each JUSTPAYTO Account corresponds to a depository account and is non-transferrable. You can have multiple JUSTPAYTO Accounts for several depository accounts; however, usernames cannot be the same. Receiving your Funds from Transactions Funds from your transactions (minus our fees) are paid to you at a schedule communicated to you once your JUSTPAYTO Account is approved. Initial payouts for your transactions are typically sent to your nominated deposit account (ie. bank account) within 1-7 days. A certain amount of your funds may be subject to an additional hold period (e.g. Daily Deposit Limit, Escrow) with terms determined by your membership account and/or sender payment options. You are responsible for refunds, returns, and liable for customer disputes (chargebacks).
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">Chargebacks and Refunds</h2>
            <p className="text-white/70 leading-relaxed">
                For valid chargebacks and refunds, we have authority to debit your depository account for the charges and corresponding fees.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">Termination and Other Legal Terms</h2>
            <p className="text-white/70 leading-relaxed">
                We can terminate this agreement at any time (especially if you do something bad). You can also terminate your account anytime. Termination is effective immediately. Termination does not alter your liability for processed payments or related chargebacks.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">JUSTPAYTO Terms of Service</h2>
            <p className="text-white/70 leading-relaxed">
                The Terms and Conditions described here constitute a legal agreement (“Agreement”) between an individual, the sole proprietor or business organization listed as the “Recipient” on the service registration page (sometimes referred to as “you,” “your”, “user”), JUSTPAYTO Philippines Corporation (“JUSTPAYTO”), and the Banks (“the banks”, collectively with JUSTPAYTO referred to as “we”, “our” or “us”).
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">Section A: JUSTPAYTO Services</h2>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">1. Our Role</h2>
            <p className="text-white/70 leading-relaxed">
                JUSTPAYTO Payments helps you accept and process credit card, debit card and other types of payments (collectively “Payments”) from your senders who want to pay you for products or services or transfer money. JUSTPAYTO’s card processing service supports PH-issued card and most non-PH issued Payments with a Visa, MasterCard logo (collectively “the Card Networks”) including credit, debit, and pre-paid. JUSTPAYTO is not a bank or a money services business (“MSB”) and JUSTPAYTO does not offer banking or MSB services as defined by the Banko Sentral ng Pilipinas. In addition, we do not assume any liability for the products or services purchased using JUSTPAYTO Payments. You will be required to register with JUSTPAYTO to use JUSTPAYTO Payments (see Registering for JUSTPAYTO).
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">2. JUSTPAYTO Payments</h2>
            <p className="text-white/70 leading-relaxed">
                We provide a Personal Payment Page, an API and other software to enable you to use JUSTPAYTO Payments. We reserve the right to require you install or update any and all software updates to continue using JUSTPAYTO Payments. JUSTPAYTO Payments includes software that manages your recurring payments on our subscription service. JUSTPAYTO Payments also includes software to help you manage recurring and subscription billing charges for your products and services. It is your responsibility to obtain your senders’ consent to be billed on a recurring basis in compliance with applicable legal requirements and Card Network payment rules.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">3. Authorization for Handling of Funds</h2>
            <p className="text-white/70 leading-relaxed">
                By accepting this agreement, you authorize us to receive and disburse funds on your behalf when such funds from your transactions (credit card, debit card, fund transfer, over-the-counter) settle from the Card Networks, Banks, and Affiliates. You further authorize JUSTPAYTO to instruct related services on how your transaction settlement funds should be disbursed to you (deposit on your bank account, conversion to virtual currency, payment for bills, etc) and the timing of such disbursements. Settlement funds will be held in a deposit account at the banks pending disbursement of the funds to you in accordance with the terms of this contract. You agree that you are not entitled to any interest or other compensation associated with the settlement funds held by the banks pending settlement to your designated settlement account, that you have no right to direct that deposit account, and that you may not assign any interest in the deposit account at the banks. We may periodically make available to you information in the JUSTPAYTO dashboard regarding anticipated settlement amounts received on your behalf from the Partner Networks and are being held pending settlement. This settlement information does not constitute a deposit or other obligation of JUSTPAYTO or the banks to you. This settlement information reflected in the JUSTPAYTO dashboard is for reporting and informational purposes only, and you are not entitled to and have no ownership or other rights in settlement funds until such funds are credited to your designated settlement account. Your authorizations set forth herein will remain in full force and effect until your JUSTPAYTO Account is closed or terminated.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">4. Payment Methods</h2>
            <p className="text-white/70 leading-relaxed">
                You may only process payments when authorized to do so by your customer (sender). JUSTPAYTO will only process transactions that have been authorized by the applicable Partner Network, bank, or card issuer.<br /><br/>You are solely responsible for verifying the identity of your senders, ensuring that they have authorized the transaction, and determining their eligibility to purchase your products and services. JUSTPAYTO does not guarantee or assume any liability for transactions authorized and completed that are later reversed or charged back (see Chargebacks below). You are solely responsible for all reversed or charged back transactions, regardless of the reason for, or timing of, the reversal or chargeback. JUSTPAYTO may add or remove one or more payment types or networks at any time. If we do so we will use reasonable efforts to give you prior notice of the removal.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">5. Customer Service</h2>
            <p className="text-white/70 leading-relaxed">
                We will provide you with customer service to resolve issues relating to your JUSTPAYTO Account, use of the JUSTPAYTO Services, and the distribution of funds to your nominated settlement account. You and you alone are responsible for providing service to your senders for any and all issues related to your products and services, including but not limited to issues arising from the processing of your senders’ money transfer through JUSTPAYTO Payments.
            </p>
          </section>
          
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">6. Taxes</h2>
            <p className="text-white/70 leading-relaxed">
                It is your responsibility to determine what, if any, taxes apply to the sale of your products and services and/or the payments you receive in connection with your use of JUSTPAYTO Services (“Taxes”). It is solely your responsibility to assess, collect, report, or remit the correct tax to the proper tax authority. We are not obligated to, nor will we determine whether Taxes apply, or calculate, collect, report, or remit any Taxes to any tax authority arising from any transaction.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">7. Your Data Security Obligations</h2>
            <p className="text-white/70 leading-relaxed">
                You are fully responsible for the security of data on your site, through your app, or otherwise in your possession. You agree to comply with all applicable laws and rules in connection with your collection, security, and dissemination of any personal, financial, Bank, or transaction information (defined as “Payment Data”) on your site or through your app. While JUSTPAYTO helps to make compliance easier, you are solely responsible for compliance with any laws, regulations, or rules applicable to your business.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">8. Security and Fraud Controls</h2>
            <p className="text-white/70 leading-relaxed">
                JUSTPAYTO is responsible for protecting the security of Payment Data in our possession and will maintain commercially reasonable administrative, technical, and physical procedures to protect all the personal information regarding you and your senders that is stored in our servers from unauthorized access and accidental loss or modification. However, we cannot guarantee that unauthorized third parties will never be able to defeat those measures or use such personal information for improper purposes. You acknowledge that you provide this personal information regarding you and your senders at your own risk. We recommend you review our Privacy Policy, which will help you understand how we collect, use and safeguard the information you provide to us.<br/><br/>JUSTPAYTO may provide or suggest security procedures and controls intended to reduce the risk to you of fraud (“Security Controls”). These Security Controls may include processes or applications that are developed by JUSTPAYTO or by third parties, including but not limited to providing two-factor authentication for logging into your JUSTPAYTO Account. You agree to review all Security Controls and choose those that are appropriate for your business to protect against unauthorized transactions and, if necessary, use other procedures and controls not provided by us. Disabling or failing to properly use Security Controls increases your exposure to unauthorized Card transactions. Keep in mind that you are responsible for the use of lost or stolen data that is used to purchase products or services from your business. We are not liable for and do not insure against losses to you or your senders resulting from the use of lost or stolen data with JUSTPAYTO Payments (including but not limited to losses arising from the use of lost or stolen credit Payments to make purchases from your site or app, or those caused by a compromise of your login credentials).
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">9. Audit Right</h2>
            <p className="text-white/70 leading-relaxed">
                If we believe that a security breach or compromise of data has occurred, we may require you to have a third-party auditor that is approved by us conduct a security audit of your systems and facilities and issue a report to be provided to us, our banking partners, and the Card Networks.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">10.Your Privacy</h2>
            <p className="text-white/70 leading-relaxed">
                Privacy and the protection of personal information are very important to us. You acknowledge that you have received, read in full, and agree with the terms of our Privacy Policy, linked to and incorporated into this Agreement by reference, which contains your consent to our collection, use, retention, and disclosure of personal information as well as other matters. The Privacy Policy also explains how and for what purposes we collect, use, retain, disclose, and safeguard the personal information provided to us. You acknowledge that we are required to provide your business name and limited information to financial services providers as part of JUSTPAYTO Payments. You specifically consent to the fulfillment of the obligations related to the listing by us or our payment processor and to the listing itself and you waive and hold harmless us or our payment processor from all claims and liabilities you may have as a result of such reporting.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">11.Privacy of Others</h2>
            <p className="text-white/70 leading-relaxed">
                You represent to JUSTPAYTO that you are and will continue to be in compliance with all applicable privacy laws. You further represent that you have obtained all necessary rights and consents under applicable law to disclose to JUSTPAYTO – or allow JUSTPAYTO to collect, use, retain, and disclose – any data that you provide to us or authorize us to collect, including information that we may collect directly from your end users via cookies or other means. As between you and JUSTPAYTO, you are solely responsible for disclosing to your senders, as applicable, that you are utilizing JUSTPAYTO Services and providing customer data to JUSTPAYTO.If you receive information about others, including cardholders, through the use of the JUSTPAYTOServices, you must keep such information confidential and may only use it in connection with the JUSTPAYTO Services. You may not disclose or distribute any such information to a third party or use any such information for marketing purposes unless you receive the express consent of the user to do so. You may not disclose card information to any third party, other than in connection with processing a card transaction requested by your customer using JUSTPAYTO Payments.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">12.Restricted Use</h2>
            <p className="text-white/70 leading-relaxed">
                You are required to obey all laws, rules, and regulations applicable to your use of the JUSTPAYTO Services (for example, those governing financial services, consumer protections, unfair competition, anti-discrimination, or false advertising). In addition to any other requirements or restrictions set forth in this Agreement, you will not use JUSTPAYTO Payments to (i) utilize the credit available on any Card to provide cash advances to cardholders; (ii) submit any transaction for processing that does not arise from your sale of products or services to a buyer customer, or acceptance of a bona fide charitable donation; (iii) act as a payment intermediary or aggregator or otherwise resell our services on behalf of any third party; (iv) send what you believe to be potentially fraudulent authorizations or fraudulent transaction; or (v) use JUSTPAYTO in a manner that Visa, MasterCard, American Express, Discover, or any other Card Network, banks or payment network might reasonably believe to be an abuse of such network or a violation of its applicable rules.<br/><br/>You further agree not to, nor to permit any third party to, do any of the following with the JUSTPAYTO Services: (i) access or attempt to access JUSTPAYTO systems, programs, or data that are not made available for public use; (ii) copy, reproduce, republish, upload, post, transmit, resell, or distribute in any way material from JUSTPAYTO, JUSTPAYTO’s website, or JUSTPAYTO Services; (iii) permit any third party to use JUSTPAYTO Services via a rental, lease, timesharing, service bureau, or other arrangements; (iv) transfer any rights granted to you under this Agreement; (v) work around any of the technical limitations, use any tool to enable features or functionalities that are otherwise disabled – or decompile, disassemble, or otherwise reverse engineer – except to the extent that such restriction is expressly prohibited by law; (vi) perform or attempt to perform any actions that would interfere with the normal operation, or prevent access to or use by our other users, or impose an unreasonable or disproportionately large load on our infrastructure; or (vii) use in a manner that is not expressly permitted in this Agreement.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">13.Suspicion of Unauthorized or Illegal Use</h2>
            <p className="text-white/70 leading-relaxed">
                We reserve the right to not authorize or settle any transaction or to terminate your accountwhich we believe is in violation of this Agreement, any other JUSTPAYTO agreement, or exposes you, other JUSTPAYTO users, financial services providers, or JUSTPAYTO to harm or unnecessary risk, including but not limited to fraud and other criminal acts. You grant us authorization to share information with law enforcement about you, your transactions, or your JUSTPAYTOAccount if we reasonably suspect that your use of JUSTPAYTO has been for an unauthorized, illegal, or criminal purpose. Please refer to the Anti-Money Laundering Law, RA9160.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">14.Banks, Affiliates, Partner Networks’ Rules</h2>
            <p className="text-white/70 leading-relaxed">
                The Banks, Affiliates, Partner Networks have established guidelines, bylaws, rules, and regulations (“Network Rules”). You are required to comply with all applicable Network Rules that are applicable to Recipients. You can review portions of the Network Rules at Philippine Banks, Banko Sentral ng Pilipinas, Visa, and MasterCard. The Networks reserve the right to amend the Network Rules. JUSTPAYTO reserves the right to amend the Agreement at any time with notice to you as necessary to comply with Network Rules or otherwise address changes to the JUSTPAYTO Services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">15.Disclosures and Notices</h2>
            <p className="text-white/70 leading-relaxed">
                You agree that JUSTPAYTO can provide disclosures and notices regarding the JUSTPAYTO Services to you by posting such disclosures and notices through the JUSTPAYTO dashboard, emailing them to the email address listed in your JUSTPAYTO Account, mailing them to the address listed in your JUSTPAYTO Account, or posting them to our website. You also agree that electronic disclosures and notices have the same meaning and effect as if we had provided you with a paper copy. Such disclosures and notices will be considered to be received by you within 24 hours of the time it is posted to our website or emailed to you unless we receive notice that the email was not delivered.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">16.References to Our Relationship</h2>
            <p className="text-white/70 leading-relaxed">
                You agree that, from the time you begin processing payment with JUSTPAYTO until you terminate your account with us, we may identify you as a customer of JUSTPAYTO. Neither you nor we will imply any untrue sponsorship, endorsement or affiliation between you and JUSTPAYTO.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">17.Additional Services</h2>
            <p className="text-white/70 leading-relaxed">
                From time to time we may offer you additional features or services (“Additional Services”), such as JUSTPAYTO Business Account, loan services, or escrow services, which may be subject to additional or different terms of service. As with JUSTPAYTO Services, you may not use these Additional Services unless you agree to the applicable terms of service. Except where expressly stated otherwise, your use of Additional Services will have no impact on the applicability of this Agreement to the Service.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">Section B: Registering your JUSTPAYTO Account</h2>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">1. Registration</h2>
            <p className="text-white/70 leading-relaxed">
                The JUSTPAYTO Services are only made available under this Agreement to persons in the Philippines that intend to send and accept fund online, operate a business selling products or services, or to accept donations for a bona fide charitable organization. JUSTPAYTO Payments may be used to accept payments for personal, family, or household purposes. To use JUSTPAYTO Services, you will first have to register. When you register, we will collect basic information including your name, location, email address, tax identification number, phone number, and deposit account (ie. bank account) details. You will also be required to provide an email address and password for your JUSTPAYTO Account. You may not register another account with JUSTPAYTO if we have already rejected an account for you or your business. If you believe your original application was rejected in error, please contact our Support team to review your account.<br/><br/>You may choose to register as an individual or as a business organization. If you register as a business organization, you must also provide information about an owner or principal of the business and you must be authorized to act on behalf of the business and must have the authority to bind the business to this agreement. Keep in mind that you are accepting the terms and conditions of this agreement on behalf of the business. If you are a sole proprietor, the term “you” will mean you, the natural person, as well as the business organization that you represent.

            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">2. Descriptions and URL</h2>
            <p className="text-white/70 leading-relaxed">
                As part of your registration, you must provide your personal social media url or business url and your name or the business’s legal name. To avoid customer confusion and transaction disputes, you must enter a description that clearly identifies you or your business as well as an accurate url.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">3. Verification and Underwriting</h2>
            <p className="text-white/70 leading-relaxed">
                To verify your identity, we will require information including, but not limited to, your bank account or related depository account, tax id, social security number, and date of birth. We may also ask for additional information to help verify your identity and assess your business risk including business invoices, a driver’s license or other government-issued identification, or a business license. We may ask you for financial statements. We may request for your permission to do a physical inspection at your place of business and to examine books and records that pertain to your compliance with this agreement. Your failure to comply with any of these requests within five (5) days may result in suspension or termination of your JUSTPAYTO Account. JUSTPAYTO will use your information to verify with the banks (or non-bank financial institutions) that the bank account (or related depository account) you submitted is valid and existing. After we have collected and verified all your information, JUSTPAYTO will review your account and determine if you are eligible to use the JUSTPAYTO services. JUSTPAYTO may also share your information with our payment processors (such as the banks), each of which may also make a determination regarding your eligibility. We will notify you once your account has been either approved or deemed ineligible for use of the JUSTPAYTO services.<br/><br/>By accepting the terms of this agreement, you authorize us to retrieve information about you by using third parties, including banks, government agencies, and other information providers. You acknowledge that such information retrieved may include your name, address history, bank account, credit history, and other data about you. JUSTPAYTO may periodically update this information to determine whether you continue to meet our Eligibility Requirements.<br/><br/>You agree that JUSTPAYTO is permitted to contact and share information about you and your application (including whether you are approved or declined), and your use of JUSTPAYTO with the financial services providers we work with, including the banks. This includes sharing information (a) about your transactions for regulatory or compliance purposes, (b) for use in connection with the management and maintenance of the program, (c) to create and update their customer records about you and to assist them in better serving you, and (d) to conduct JUSTPAYTO’s risk management process.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">4. The JUSTPAYTO Services</h2>
            <p className="text-white/70 leading-relaxed">
                By registering for JUSTPAYTO, you confirm that you are either a legal resident of the Philippines, a Philippine citizen, or a business entity authorized to conduct business by the location in which you operate.<br/><br/>A Filipino user abroad with a Philippine depository account may use JUSTPAYTO for accepting funds online, subject to the provisions of Section D, No. 9 of this Terms of Reference which provides:<br/><br/>The JUSTPAYTO services are controlled and operated from facilities in the philippines. Except where expressly stated otherwise, JUSTPAYTO makes no representations that the JUSTPAYTO services are appropriate or available for use in other locations. Those who access or use the JUSTPAYTO services from other jurisdictions do so at their own volition and are entirely responsible for compliance with all applicable philippines, foreign and local laws and regulations, including but not limited to export and import regulations. You may not use them JUSTPAYTO services from, or on behalf of persons or entities (a) in a country embargoed by the philippines, or (b) blocked or denied by the philippine government. Unless otherwise explicitly stated, all materials contained in the JUSTPAYTO services are solely directed to individuals, companies, or other entities located in the philippines.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">5. Prohibited Businesses</h2>
            <p className="text-white/70 leading-relaxed">
                There are certain categories of businesses and business practices for which the JUSTPAYTOservices cannot be used (“prohibited businesses”). Many of these prohibited business categories are imposed by partner network rules or the requirements of our banking providers or processors. We maintain a list here: prohibited businesses. By registering a JUSTPAYTO Account, you confirm that you will not use the JUSTPAYTO services in connection with any of the prohibited businesses. If you are uncertain as to whether a business is a prohibited business or has questions about how these requirements apply to your business, please contact us.JUSTPAYTO reserves the right to terminate your account for any reason we see fit.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">Section C: Processing Card Transactions, Receiving Your Funds, and Fees</h2>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">1. Processing Card Transactions</h2>
            <p className="text-white/70 leading-relaxed">
                As used in this agreement, a “chargeback” is a request that your customer files directly with an issuing bank to reverse or invalidate a processed payment, and a “refund” means a reversal of a charge, in whole or in part, that you initiate. “claim” means a challenge to a payment that you or buyer customer files directly with JUSTPAYTO. “reversal” means JUSTPAYTO reverses the settlement of funds from a processed card transaction that you received because (a) the card transaction is invalidated by the card issuer for any reason, (b) the settlement funds were sent to you, in error for any reason, (c) the sender of the payment did not have the authorization to send the payment (for example, the purchaser used a card that did not belong to him or her), (d) you received the payment for activities that violated this agreement or any other agreement you have with JUSTPAYTO, or (e) we decided a claim against you.<br/><br/>You agree that you will honor all eligible transactions presented for payment by your senders for your products and services in accordance with the network rules, this agreement and any operating guides that we may provide you from time to time. You acknowledge that the existence of an affirmative authorization from us or the card networks does not mean that a particular card transaction won’t result in a chargeback, reversal or claim at some later date. While you may charge fees for your products or services, you may not impose any fee or surcharge for payment processing on a customer that seeks to use an eligible payment card or misrepresent fees charged for payment processing. You will provide a receipt to the customer at the conclusion of the purchase transaction that includes all information required undercard network rules and applicable law.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">2. Payouts and Transaction History</h2>
            <p className="text-white/70 leading-relaxed">
                We will pay out funds settling from the Card Networks to your designated bank or settlement account (“Depository account”) you provide when registering your JUSTPAYTO Account. Funds will be settled in the Depository account in the amounts actually received (less our Fees, as defined below) for transactions processed by JUSTPAYTO Payments. You are responsible for the accuracy and correctness of information regarding your Depository account, including inputting the correct information as part of registering or updating your Depository account. The actual the timing of the transfers to your Depository account of the settling funds will be subject to the Payout Schedule (as defined below).<br/><br/>After the transfer of funds is initiated to your Depository account, we will update information in your JUSTPAYTO Account to reflect settlement. Information regarding your transactions that are processed and settled using JUSTPAYTO Payments (“Transaction History”) will be available to you when you log in to your JUSTPAYTO Account. While will provide Transaction History in your JUSTPAYTO Account, you are solely responsible for compiling and retaining permanent records of all transactions and other data associated with your JUSTPAYTO Account as may be required for your business. JUSTPAYTO is not obliged for maintaining Transaction History or other records in a manner consistent with your record retention obligations and may change the duration of the Transaction History at any time, but will always maintain the previous 18 months’ transactions.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">3. Payout Schedule</h2>
            <p className="text-white/70 leading-relaxed">
                “Payout Schedule” refers to the time it takes for us to initiate a transfer to your designated deposit account of settlement funds arising from transactions processed through JUSTPAYTO payments. Once your nominated deposit account (ie. Bank Account) information has been reviewed, JUSTPAYTO will initiate transfer of settlement funds (net of fees, chargebacks, and other funds owed to us for any reason) in accordance with the payout schedule, the terms of which will be made available to you when you login to your JUSTPAYTO dashboard. The settlement funds should normally be credited to your nominated deposit account within 1-7days of us initiating the payout. The initial transfer to your nominated deposit account may be delayed review of your account. We are not responsible for any action taken by the financial institution holding your nominated deposit account that may result in some or all of the funds not being credited to your nominated deposit account or not being made available to you. You can contact us at any time to inquire about changing the timing of your payout schedule and will be informed of the process and requirements for JUSTPAYTO to review your payout schedule.<br/><br/>We reserve the right to change the Payout Schedule, suspend payouts to your nominated deposit Account, or initiate a Reversal should we determine it is necessary due to pending disputes, excessive or anticipated excessive Chargebacks or Refunds, or other suspicious activity associated with your use of JUSTPAYTO Payments, or if required by law or court order.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">4. Reconciliations and Errors</h2>
            <p className="text-white/70 leading-relaxed">
                Transaction history will be available to you when you log in to the JUSTPAYTO dashboard. You are responsible for reconciling your transaction history with your actual transactions and agree to notify us of any errors or discrepancies in your transaction history (each an “error”) arising from such reconciliation and verification. We will investigate reported errors and attempt to rectify any errors that you or we discover. In the event, you are owed money as a result of an error, please contact us immediately. While we may still work with you to reconcile errors, your failure to notify us such errors within 60 days of when it first appears on your transaction history will be deemed a waiver of any right to amounts that may be owed to you in connection with any such error, including any related charges.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">5. Refunds and Returns</h2>
            <p className="text-white/70 leading-relaxed">
                Full Refunds must be for the exact amount of the original transaction including tax, handling charges, and others. The Refund amount may not exceed the original sale amount except by an amount equal to any reimbursements to the customer for postage costs incurred for product returns. You will use best efforts to process all Refunds within 60 days after the original transaction date, and you acknowledge that Refunds processed after that time may not be capable of being processed.<br/><br/>JUSTPAYTO will deduct the refund amount (including any applicable fees) from settlement funds owed to you from the processing of other transactions. Where these funds are not sufficient, you authorize JUSTPAYTO to (through its participating banks) initiate a debit entry to your depository account (ie. Bank account) in the amount necessary to complete the refund transaction to the cardholder’s card. In the event JUSTPAYTO cannot debit your depository account, you agree to pay all funds owed to JUSTPAYTO immediately upon demand. You are solely responsible for accepting and processing returns of your products and services. We have no responsibility or the obligation for processing such returns, or for responding to your senders’ inquiries about such returns.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">6. Chargebacks</h2>
            <p className="text-white/70 leading-relaxed">
                A Chargeback is typically caused when a customer disputes a charge that appears on their bill. A Chargeback may result in the reversal of a transaction where you are immediately liable for the amount of the transaction. You can be assessed Chargebacks for (i) customer disputes; (ii) unauthorized or improperly authorized transactions; (iii) transactions that do not comply with Network Rules or the terms of this Agreement or are allegedly unlawful or suspicious; or (iv) any reversals for any reason by the Card Network, our processor, or the acquiring or issuing banks. When a Chargeback is issued, you are immediately liable to JUSTPAYTO for the full amount of the transaction related to the Chargeback plus any associated Fees, fines, expenses or penalties (including those assessed by the Card Networks or our payment processors).<br/><br/>You agree that JUSTPAYTO may recover these amounts by debiting your depository account (bank account, virtual wallet, etc.), or setting off any amounts owed to you by us. This is done automatically, through our partnership agreement with the financial institution (bank, non-bank) where your depository account resides.<br/><br/>If we are unable to recover funds related to a Chargeback for which you are liable, you will pay us the full amount of the Chargeback immediately upon demand. Where such amounts are not immediately paid to us, you agree to pay all costs and expenses, including without limitation attorneys’ fees and other legal expenses, incurred by or on behalf of us in connection with the collection of any unpaid Chargebacks unpaid by you.<br/><br/>If we reasonably believe that a Chargeback is likely with respect to any transaction, we may withhold the amount of the potential Chargeback from payments otherwise due to you under this Agreement until such time that: (a) a Chargeback is assessed due to a customer’s complaint, in which case we will retain the funds; (b) the period of time under applicable law or regulation by which the customer may dispute that the transaction has expired, or (c) we determine that a Chargeback on the transaction will not occur.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">7. Contesting your Chargebacks</h2>
            <p className="text-white/70 leading-relaxed">
                You or JUSTPAYTO may elect to contest Chargebacks assessed against you. JUSTPAYTO may provide you with assistance including notifications and support to help contest your Chargebacks, but we do not assume any liability for our role or assistance in contesting Chargebacks.<br/><br/>You agree to provide us with the necessary information, in a timely manner, and at your expense, to investigate or help resolve any Chargeback. You also grant us permission to share records or other information required with financial institutions and Card Networks to help resolve any disputes. You acknowledge that your failure to provide us with complete and accurate information in a timely manner may result in an irreversible Chargeback being assessed.<br/><br/>If the Chargeback is not resolved in your favor, we may recover the Chargeback amount and any associated fees from you. We reserve the right, upon notice to you, to charge a fee for mediating or investigating Chargeback disputes.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">8. Excessive Chargebacks</h2>
            <p className="text-white/70 leading-relaxed">
                At any point, JUSTPAYTO, The banks, the Card Networks, or our payment processors may determine that you are incurring excessive Chargebacks. Excessive Chargebacks may result in additional fees, penalties, or fines. Excessive Chargebacks may also result in (a) additional controls and restrictions put on your use of JUSTPAYTO Payments, including without limitation, (i) increases to your applicable Fees, or (ii) delays in your Payout Schedule; or (b) possible suspension or termination of your JUSTPAYTO Account and access to the JUSTPAYTO Services. The Card Networks may also place additional controls or restrictions as part of their own monitoring programs for Recipients with excessive Chargebacks.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">9. JUSTPAYTO Fees</h2>
            <p className="text-white/70 leading-relaxed mb-6">
                You agree to pay all fees assessed by us to you for providing the JUSTPAYTO Services described in this Agreement ("Fees"). Except as otherwise stated in writing by JUSTPAYTO, these fees will be calculated pursuant to the Fee Schedule linked to here and incorporated into this Agreement by reference. We reserve the right to revise our Fees anytime.
            </p>
            
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-ink-2 border border-white/10">
                    <th className="text-brand text-left px-4 py-3 font-semibold border border-white/10">FEATURES</th>
                    <th className="text-brand text-left px-4 py-3 font-semibold border border-white/10">PERSONAL ACCOUNT</th>
                    <th className="text-brand text-left px-4 py-3 font-semibold border border-white/10">BUSINESS ACCOUNT</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Creating an Account</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">P1,000/month</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Personalized Payment Page</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Request money (invoice feature)</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Request money (invoice feature)</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Advanced Invoice feature (mass invoicing)</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">NONE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Receive money via Credit Card (MDR++)</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Receive money via Debit Card</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Receive money via Cash deposit/pickup (pricing++)</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Daily transaction limit</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">P5,000</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">P500,000</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">JUSTPAYTO ATM Debit Card</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">P500 (one time)</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Withdrawing money via JUSTPAYTO ATM Debit Card</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Downloadable transaction history</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Email/Chat-based Customer Service</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">FREE</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">JUSTPAYTO button (site integration)</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">NONE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">+P10 per transaction</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">JUSTPAYTO Capital</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">NONE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">3% of loan amount</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">JUSTPAYTO Business Starter Program</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">NONE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">3% of loan amount</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">JUSTPAYTO Escrow</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">NONE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">3% of transaction</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">Government Services</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">NONE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">3% of transaction</td>
                  </tr>
                  <tr className="hover:bg-ink-2/50 transition-colors border border-white/10">
                    <td className="text-white/70 px-4 py-3 border border-white/10">API/Payments Platform</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">NONE</td>
                    <td className="text-white/70 px-4 py-3 border border-white/10">0.5% of transaction</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-white/70 leading-relaxed mb-6">
                You acknowledge that you are also responsible for any penalties or fines imposed on JUSTPAYTO or you by any Partner Network, bank or financial institution as a result of your use of the JUSTPAYTO Services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">10. Our Collection Rights</h2>
            <p className="text-white/70 leading-relaxed">
                To the extent permitted by law, we may collect any obligations you owe us under this Agreement by deducting the corresponding amounts from your Depository account or from funds payable to you arising from the settlement of transactions, including funds from another one or your JUSTPAYTO Accounts. Fees will be assessed at the time a transaction is processed and will be first deducted from the funds received for such transactions. If the settlement amounts are not sufficient to meet your obligations to us, we may debit your Depository account registered in your JUSTPAYTO Accounts for any amounts owed to us. Your failure to fully pay amounts that you owe us on demand is a material breach of this Agreement and you will be liable for our costs associated with the collection in addition to the amount owed, including without limitation attorneys’ fees and expenses, costs of any arbitration or court proceeding, collection agency fees, and any applicable interest.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">11. Depository Account</h2>
            <p className="text-white/70 leading-relaxed">
                In certain circumstances, we may determine that your depository account (bank account, virtual wallet, etc.) is necessary to provide the JUSTPAYTO services to you. Where needed, JUSTPAYTO may, in its sole discretion, set the terms of your account and notify you of such terms, which may require that a certain amount (including the full amount) of the funds received for your transaction is held for a period of time or that additional amounts are held in your depository account. JUSTPAYTO, in its sole discretion, may elect to change the terms of the account at any time for any reason based on your payment processing history or as requested by our payment processors.<br/><br/>JUSTPAYTO may fund your nominated deposit Account through (i) funds owed to you for transactions submitted through the JUSTPAYTO Service, (ii) debiting your Depository account, (iii) through other sources associated with your JUSTPAYTO Account, or (iv) requesting that you provide funds to JUSTPAYTO for deposit
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">Section D: License, Termination, and Other General Legal Terms</h2>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">1. Your License to Use the JUSTPAYTO Services; Our Trademarks</h2>
            <p className="text-white/70 leading-relaxed">
                JUSTPAYTO grants you a personal, limited, non-exclusive, revocable, non-transferable license, without the right to sublicense, to electronically access and use the JUSTPAYTO Services solely to (a) accept and receive payments, (b) manage the funds you so receive, and (c) build applications utilizing the JUSTPAYTO Services in a manner consistent with this Agreement and the documentation available to you on our website. This license includes the use of the APIs, documentation, images, support pages, and any updates thereto provided to you by JUSTPAYTO. Where updates are subject to new or additional terms, we will update this Agreement or provide notice to you. We may terminate this license at any time if you use the JUSTPAYTO Services or content, except as permitted by this Agreement.<br/><br/>We may also periodically make available certain JUSTPAYTO logos, trademarks, or other identifiers for your use (“JUSTPAYTO Marks”). If we do so, you will use them subject to and in accordance with JUSTPAYTO’s then current JUSTPAYTO Marks Usage Agreement. JUSTPAYTO may limit or revoke your ability to use JUSTPAYTO Marks at any point. All rights not provided in the JUSTPAYTO Marks Usage Agreement are expressly reserved by JUSTPAYTO. We may change JUSTPAYTO Marks from time to time. In the event that JUSTPAYTO Marks or JUSTPAYTO Marks Usage Agreement is changed, you will (a) use the current version of the JUSTPAYTO Marks and (b) use JUSTPAYTO Marks consistent with the JUSTPAYTO Marks Usage Agreement.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">2. Ownership</h2>
            <p className="text-white/70 leading-relaxed">
                JUSTPAYTO provides you a limited license to use the JUSTPAYTO Services as described in and subject to this Agreement. Each of the foregoing is licensed and not sold, and we reserve all rights not expressly granted to you in this Agreement. The JUSTPAYTO Services are protected by copyright, trade secret and other intellectual property laws. We own all interest, title, and other worldwide IP Rights (as defined below) in the JUSTPAYTO Services and all copies of the JUSTPAYTO Services.<br/><br/>For the purposes of this agreement, “IP rights” means all patent rights; copyright, including rights in derivative works; moral rights; rights of publicity; trademark, trade dress, and service mark rights; goodwill; trade secret rights; and other intellectual property rights as may now exist or hereafter come into existence, including all applications and registrations, renewals, and extensions thereof, under the laws of any state, country, territory, or other jurisdiction. You may choose to or we may invite you to submit comments or ideas about the JUSTPAYTO services, including without limitation about how to improve the JUSTPAYTO services or our products (“ideas”). By submitting an idea, you agree that your disclosure is gratuitous, unsolicited and without restriction and will not place JUSTPAYTO under any fiduciary or other obligation, and that we are free to use the idea without any additional compensation to you, and/or to disclose the idea on a non-confidential basis or otherwise to anyone. You further acknowledge that, by acceptance of your submission, JUSTPAYTO does not waive any rights to use similar or related ideas previously known to JUSTPAYTO, or developed by its employees, or obtained from sources other than you.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">3. Term</h2>
            <p className="text-white/70 leading-relaxed">
                The agreement is effective upon the date you agree to it (by electronically indicating acceptance) and continues so long as you use the JUSTPAYTO services or until terminated by you, JUSTPAYTO, or the banks.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">4. Termination</h2>
            <p className="text-white/70 leading-relaxed">
                You may terminate this agreement by closing your JUSTPAYTO Account at any time by following the instructions on our website in your JUSTPAYTO Account profile. We may terminate this agreement and close your JUSTPAYTO Account at any time for any reason effective upon providing you notice in accordance with section a.15 above. We may suspend your JUSTPAYTOaccount and your access to the JUSTPAYTO services and any funds in your JUSTPAYTO Account, or terminate this agreement, if (I) we determine in our sole discretion that you are ineligible for the JUSTPAYTO services because of the risk associated with your JUSTPAYTO Account, including without limitation significant credit or fraud risk, or for any other reason; (ii) you do not comply with any of the provisions of this agreement; or (iii) requested by a card network or issuing financial institution.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">5. Effects of Termination</h2>
            <p className="text-white/70 leading-relaxed">
                Upon termination and closing of your JUSTPAYTO Account, we will immediately discontinue your access to the JUSTPAYTO services. You agree to complete all pending transactions, stop accepting new transactions through the JUSTPAYTO services and, where using JUSTPAYTO payments, immediately remove all JUSTPAYTO and partner network logos from your site or in your app (unless otherwise permitted to do so under a separate license from the partner networks). Any funds in our custody will be paid out to you subject to the terms of this agreement and your payout schedule.<br/><br/>Termination does not relieve you of your obligations as defined in this agreement and JUSTPAYTO may elect to continue to hold any funds deemed necessary pending resolution of any other terms or obligations defined in this agreement, including but not limited to chargebacks, fees, refunds, or other investigations or proceedings.<br/><br/>Upon termination, you agree (I) immediately cease your use of the JUSTPAYTO services, (ii) discontinue use of any JUSTPAYTO marks or ip rights licensed under this agreement, and (iii) immediately remove any JUSTPAYTO references and logos from your site or in your app. In addition, upon termination you understand and agree that (iv) the license granted under this agreement will end, (v) we reserve the right (but have no obligation) to delete all of your information and account data stored on our servers, (vi) we will not be liable to you for compensation, reimbursement, or damages in connection with your use of the JUSTPAYTO services, or any termination or suspension of the JUSTPAYTO services or deletion of your information or account data, and (vii) you are still liable to us for any chargebacks, fees, refunds, or other amounts incurred by you or through your use of JUSTPAYTO services prior to termination.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">6. Your Liability</h2>
            <p className="text-white/70 leading-relaxed">
                You are responsible for all reversals, chargebacks, claims, fines, fees, penalties and other liability arising out of or relating to your use of the JUSTPAYTO services and your breach of this agreement. You are responsible for the use of lost or stolen payments to purchase products or services from your business, and selected and implementing security controls that are appropriate for your business. You agree to reimburse your customer, JUSTPAYTO, the banks, and any third party designated by JUSTPAYTO or the banks for any and all such liability. JUSTPAYTO will have the final decision-making authority with respect to claims. You will be required to reimburse JUSTPAYTO for any liability we incur due to fulfillment or failure to fulfill obligations to your senders, including delivery of products or services. Your liability will include the full purchase price of the item plus the original shipping cost (and in some cases, you may not receive the item back). You will not receive a refund of any fees paid to JUSTPAYTO. Without limiting the foregoing, you agree to defend, indemnify, and hold harmless JUSTPAYTO, the banks, and their respective employees, directors, agents, and affiliates (collectively “disclaiming entities”) from and against any claim, suit, demand, loss, liability, damage, action, or proceeding arising out of or relating to (I) your breach of any provision of this agreement; (ii) your use of the JUSTPAYTO services with your site or app; (iii) your obligations to pay amounts owed under this agreement, including without limitation any reversals, chargebacks, claims, fines, fees, penalties and attorneys’ fees; (iv) negligence or willful misconduct of your employees, contractors, or agents; and (v) all third-party indemnity obligations we incur as a direct or indirect result of your acts or omissions (including indemnification of any card network or card issuer). JUSTPAYTO may immediately remove such amounts from your depository account and deduct the amounts owed for such liability to JUSTPAYTO from such funds.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">7. Representation and Warranties</h2>
            <p className="text-white/70 leading-relaxed">
                You represent and warrant to us that: (a) if you are a sole proprietor, you are at least 18 years of age or, if you are under 18 years of age, you’ve obtained and can evidence consent from your parent or legal guardian to your execution of this agreement and use of the JUSTPAYTO services in the manner prescribed by JUSTPAYTO; (b) you are eligible to register and use the JUSTPAYTO services and have the right, power, and ability to enter into and perform under this agreement; (c) the information you submit as part of your registration is current, accurate, and complete; (d) any transaction submitted by you will represent a bona fide transaction for permitted products or services or a charitable donation; (e) any transactions submitted by you will accurately describe the products or services sold and delivered to a purchaser, or a donation received for the purpose accurately described on your site or in your app; (f) you will not engage in any unfair, deceptive, or abusive acts or practices when utilizing the JUSTPAYTO services; (g) you will fulfill all of your obligations to each customer for which you submit a transaction and will resolve any consumer dispute or complaint directly with the purchaser; (h) you and all transactions initiated by you will comply with philippine laws, rules, and regulations applicable to your business, including any applicable tax laws and regulations; (I) except in the ordinary course of business, no transaction submitted by you through the JUSTPAYTO services will represent a sale to any principal, partner, proprietor, or owner of your entity; and (j) you will not use the JUSTPAYTO services, directly or indirectly, for any fraudulent or illegal undertaking, or in any manner so as to interfere with the normal operation of the JUSTPAYTO services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">8. No Warranties</h2>
            <p className="text-white/70 leading-relaxed">
                The JUSTPAYTO services and all accompanying documentation are provided on an “as is” and “as available” basis, without any warranties, either express, implied, or statutory, including without limitation any implied warranties of title, recipient ability, fitness for a particular purpose, and non-infringement.No advice or information, whether oral or written, obtained by you from or through the JUSTPAYTO services or from (I) JUSTPAYTO or the banks; (ii) the processors, suppliers or licensors of JUSTPAYTO or the banks; or (iii) any of the disclaiming entities will create any warranty from any disclaiming entity to you. You specifically acknowledge that neither JUSTPAYTO nor the banks have any control over the products or services that are paid for, whether provided through your site or app or otherwise, with the JUSTPAYTO services, and neither JUSTPAYTO nor the banks can ensure that your senders will complete a transaction or is authorized to do so. Without limiting the foregoing, the disclaiming entities do not warrant that the information they provide or that is provided through the JUSTPAYTO services is accurate, reliable, or correct; that the JUSTPAYTO services will meet your requirements; that the JUSTPAYTO services will be available at any particular time or location; that the JUSTPAYTO services will function in an uninterrupted manner or be secure; that any defects or errors will be corrected; or that the JUSTPAYTO services are free of viruses or other harmful components. Any subject matter downloaded or otherwise obtained through the use of the JUSTPAYTO services is downloaded at your own risk – you are solely responsible for any damage to your property or loss of data that results from such download. The disclaiming entities make no representations or warranties about how long will be needed to complete the processing of a transaction. The disclaiming entities do not warrant, endorse, guarantee, or assume responsibility for any product or service advertised or offered by a third party through the JUSTPAYTO services or any hyperlinked website or service, or featured in any banner or other advertising, and neither JUSTPAYTO nor the banks will be a party to or in any way monitor any transaction between you and third-party providers of products or services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">9. Limitation of Liability and Damages</h2>
            <p className="text-white/70 leading-relaxed">
                In no event shall a disclaiming entity be liable for any lost profits, loss of data, or any indirect, punitive, incidental, special, consequential, or exemplary damages arising out of, in connection with, or relating to this agreement or the services, including without limitation the use of, inability to use, or unavailability of the JUSTPAYTO services. Under no circumstances will any of the disclaiming entities be responsible for any damage, loss or injury resulting from hacking, tampering, or other unauthorized access or use of the service or your JUSTPAYTO Account or the information contained therein, or your failure to use or implement security controls that are appropriate for your business. The disclaiming entities assume no liability or responsibility for any (a) personal injury or property damage, of any nature whatsoever, resulting from your access to or use of the JUSTPAYTO services; (b) any unauthorized access to or use of servers used in connection with the JUSTPAYTO services and/or any and all personal information stored therein; (c) any interruption or cessation of transmission to or from the JUSTPAYTO services; (d) any software bugs, viruses, trojan horses, or other harmful code that may be transmitted to or through the JUSTPAYTO services; (e) any errors, inaccuracies or omissions in any content or information, for any loss or damage incurred as a result of the use of any content or information, in each case posted, emailed, stored, transmitted, or otherwise made available through the JUSTPAYTO services; and/or (f) user content or the defamatory, offensive, or illegal conduct of any third party. Without limiting anything to the contrary, the disclaiming entities’ cumulative liability to you shall be limited to direct damages and in all events shall not exceed in the aggregate the number of fees paid by you to JUSTPAYTO during the three (3) month period immediately preceding the event giving rise to the claim for liability.<br/><br/>This limitation of liability section applies regardless of the legal theory on which the claim is based, including without limitation contract, tort (including negligence), strict liability, or any other basis. The limitations apply even if JUSTPAYTO or the banks have been advised of the possibility of such damage. The foregoing will apply to the fullest extent permitted by law in the applicable jurisdiction.<br/><br/>The JUSTPAYTO services are controlled and operated from facilities in the Philippines. Except where expressly stated otherwise, JUSTPAYTO makes no representations that the JUSTPAYTO Services are appropriate or available for use in other locations. Those who access or use the JUSTPAYTO services from other jurisdictions do so at their own volition and are entirely responsible for compliance with all applicable Philippines, foreign and local laws and regulations, including but not limited to export and import regulations. You may not use the JUSTPAYTO services from, or on behalf of persons or entities (a) in a country embargoed by the Philippines, or (b) blocked or denied by the Philippine government. Unless otherwise explicitly stated, all materials contained in the JUSTPAYTO services are solely directed to individuals, companies, or other entities located in the Philippines.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">10.Disputes; Choice of Law; Jurisdiction and Venue</h2>
            <p className="text-white/70 leading-relaxed">
                You agree that any disputes arising out of or relating to this agreement or the JUSTPAYTO Services will be resolved in accordance with this section 10. This agreement is governed by the laws of the Philippines without regard to its choice of law provisions. The exclusive venue for any actions or claims arising under or related to this agreement will be the courts of Pasig City, Philippines. Headings are included in this agreement for convenience only, and will not be considered in interpreting this agreement. The agreement does not limit any rights that we may have under trade secret, copyright, patent, or other laws. Our delay or failure to assert any right or provision under this agreement will not constitute a waiver of such right or provision. No waiver of any term of this agreement will be deemed a further or continuing waiver of such term or any other term.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">11.Right to Amend</h2>
            <p className="text-white/70 leading-relaxed">
                We have the right to change or add to the terms of this Agreement at any time, and to change, delete, discontinue, or impose conditions on any feature or aspect of the JUSTPAYTO Services or software with notice that we in our sole discretion deem to be reasonable in the circumstances, such as on our website. Any use of the JUSTPAYTO Services or software after our publication of any such changes will constitute your acceptance of this Agreement as modified.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">12.Assignment</h2>
            <p className="text-white/70 leading-relaxed">
                This Agreement and any rights or licenses granted hereunder may not be transferred or assigned by you without our prior written consent but may be assigned by us without consent or other restriction upon notice to you or where substantially all of JUSTPAYTO’s assets are sold. Any attempt by you to assign this Agreement, or any rights or licenses granted herein, without JUSTPAYTO’s express written consent will be null and void.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">13.Change of Business</h2>
            <p className="text-white/70 leading-relaxed">
                You agree to give us at least 30 days prior to notification of your intent to change your current product or services types, your trade name, or the manner or types of payments you accept. You agree to provide us with prompt notification if you are the subject of any voluntary or involuntary insolvency petition or proceeding. You also agree to promptly notify us of any adverse change in your financial condition, any planned or anticipated liquidation or substantial change in the basic nature of your business, any transfer or sale of 25% or more of your total assets or any change in the control or ownership of you or your parent entity. You will also notify us of any judgment, writ or warrant of attachment or execution, or levy against 25% or more of your total assets not later than 3 days after you obtain knowledge of it.
            </p>
          </section>

           <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">14.Parties</h2>
            <p className="text-white/70 leading-relaxed">
                This Agreement binds you and your respective representatives and permitted and approved successors (including those by merger and acquisition) or any permitted assigns.
            </p>
          </section>

           <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">15.Third-Party Services and Links to Other Websites</h2>
            <p className="text-white/70 leading-relaxed">
                You may be offered services, products, and promotions provided by or be presented links to websites operated by third parties (“third-party services”) that utilize, integrate, or provide services related to the service. If you decide to use these third-party services, you will be responsible for reviewing and understanding the terms and conditions associated with these third-party services. You agree that we are not responsible for the performance of third-party services.<br/><br/>Our website may contain links to third-party services as a convenience to you. The inclusion of any links to third-party services does not imply an approval, endorsement, or recommendation by us. Your access or use of any third-party services is done at your own risk. You understand that third-party services are not governed by this agreement. We expressly disclaim all responsibility and liability for third-party services. Please remember that when you use a link to go from our website to a third-party service, our privacy policy is no longer in effect. Your browsing and interaction with a third-party service, including those that have a link on our website, is subject to that third-party service’s own terms and policies.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">16.Force Majeure</h2>
            <p className="text-white/70 leading-relaxed">
                No party will be liable for delays in processing or other nonperformance caused by such events as fires, telecommunications failures, utility failures, power failures, equipment failures, labor strife, riots, war, terrorist attack, nonperformance of our vendors or suppliers, acts of God, or other causes over which the respective party has no reasonable control, except that nothing in this section will affect or excuse your liabilities and obligations under Section D(10), including without limitation for Reversals, Chargebacks, Claims, fines, fees, refunds or unfulfilled products and services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">17.Responding to Legal Process</h2>
            <p className="text-white/70 leading-relaxed">
                JUSTPAYTO may respond to and comply with any writ of attachment, lien, levy, subpoena, warrant, or other legal order (“Legal Process”) that we believe to be valid. We may deliver or hold any funds or, subject to the terms of our Privacy Policy, any information as required under such Legal Process, even if you are receiving funds on behalf of third parties. Where permitted, we will use reasonable efforts to provide you notice of such Legal Process by sending a copy to the email address we have on file for you. JUSTPAYTO is not responsible for any losses, whether direct or indirect, that you may incur as a result of our complying with Legal Process.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">18.Entire Agreement</h2>
            <p className="text-white/70 leading-relaxed">
                This Agreement constitutes the entire agreement between you, JUSTPAYTO, and The banks with respect to the provision of the JUSTPAYTO Services. In the event of a conflict between this Agreement and any other JUSTPAYTO agreement or policy relating to the subject matter herein, this Agreement will prevail. These terms and conditions describe the entire liability of JUSTPAYTO, The banks, and our vendors and suppliers (including processors), set forth your exclusive remedies with respect to the JUSTPAYTO Services, and define your access and use of JUSTPAYTO Services. If any provision of this Agreement (or portion thereof) is held to be invalid or unenforceable under applicable law, then it will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law, and the remaining provisions will continue in full force and effect.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4 text-brand">19.Survival</h2>
            <p className="text-white/70 leading-relaxed mb-4">
                Notwithstanding that any provision of this agreement may prove to be illegal, invalid, or unenforceable in any respect under the applicable laws or court order, the remaining provisions of this agreement shall continue in full force and effect, under the basic intention of the parties herein have been adversely affected. without prejudice to the generality of the foregoing, the parties shall negotiate in good faith in order to agree on the terms of a mutually acceptable and satisfactory alternative provision that is legally permitted, enforceable and consistent with the applicable laws or court order in place of the illegal, invalid, or unenforceable provision, provided always that any such amendments and/or variations shall not have that effect of substantially changing that nature and characteristics of this agreement.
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

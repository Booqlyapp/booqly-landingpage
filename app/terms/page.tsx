'use client';

import Navbar from '@/components/navbar';
import Image from 'next/image';
import { useState } from 'react';

const BADGE_CHART_HEADERS = [
  'User Type',
  'What They Upload',
  'Status Badge',
  'Badge Visibility',
] as const;

// Empty userType = continuation row under the group above (matches PDF / mobile)
const BADGE_CHART_ROWS: [string, string, string, string][] = [
  ['Clients', 'Government-issued photo ID', 'Verified Member', 'Public'],
  ['Solo Beauty Professionals', 'ID only', 'Identity Verified', 'Private (internal use)'],
  ['', 'License(s) from dropdown (e.g., cosmetology, esthetics, etc)', 'Verified Professional', 'Public'],
  ['', 'Business documents (EIN, LLC, etc)', 'Verified Business', 'Public'],
  ['', 'License + business docs', 'Verified Pro+', 'Public'],
  ['Salon Suite Owners', 'Business documents (EIN, LLC, etc)', 'Suite Owner', 'Public'],
  ['Team Members (under suite)', 'ID only', 'Verified Team Member', 'Public'],
  ['', 'License(s) from dropdown (e.g., cosmetology, esthetics, etc)', 'Verified Team Pro', 'Public'],
];

const SIDEBAR_LINKS = [
  { href: '#scope', label: '1. Scope' },
  { href: '#eligibility', label: '2. Eligibility' },
  { href: '#data-collection', label: '3. Data Collection' },
  { href: '#user-accounts', label: '4. User Accounts' },
  { href: '#subscription', label: '5. Subscription & Payment' },
  { href: '#booking', label: '6. Booking & Cancellations' },
  { href: '#communication', label: '7. Communication & Reviews' },
  { href: '#referral', label: '8. Referral System' },
  { href: '#platform-tools', label: '9. Platform Tools' },
  { href: '#content-ip', label: '10. Content & IP' },
  { href: '#prohibited', label: '11. Prohibited Activities' },
  { href: '#liability', label: '12. Limitation of Liability' },
  { href: '#termination', label: '13. Termination' },
  { href: '#business-transfers', label: '14. Business Transfers' },
  { href: '#aggregated-data', label: '15. Aggregated Data' },
  { href: '#governing-law', label: '16. Governing Law' },
  { href: '#modifications', label: '17. Modifications' },
  { href: '#contact', label: '18. Contact' },
];

export default function TermsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F6FBFF]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative flex flex-col items-center text-center px-6 py-16 bg-white overflow-hidden">
        <Image src="/images/privacy-top-lock.svg" alt="Terms Illustration" width={600} height={400} className="w-[380px] md:w-[600px] mb-8" />
        <div className="w-full flex flex-col items-center">
          <p className="text-[#759CC9] font-semibold text-[20px] mb-2">Effective Date: November 23rd, 2026</p>
          <h1 className="text-3xl md:text-7xl font-semibold  mb-6">Terms and Conditions</h1>
          <p className="text-[#1E1E1E] text-sm md:text-[20px] font-light leading-relaxed max-w-[1100px] text-center px-4">
            Welcome to Booqly! These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement
            between you and Booqly LLC (&quot;Booqly,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) and govern your access to and use
            of the Booqly mobile and web applications, websites, products, services, and technologies
            (collectively, the &quot;Platform&quot;).
          </p>
          <p className="text-[#1E1E1E] text-sm md:text-[20px] font-light leading-relaxed max-w-[1100px] text-center px-4 mt-4">
            By creating an account or using any part of the Platform, you confirm that you have read,
            understood, and agreed to these Terms and our Privacy Policy.
          </p>
        </div>
        <Image src="/images/stars-frame.svg" alt="Decoration" width={40} height={40}
          className="hidden md:block absolute bottom-10 right-10 w-8 md:w-10" />
      </section>

      {/* Main Content */}
      <section className="bg-white py-16 px-6 md:px-12 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Desktop Sidebar */}
          <aside className="hidden md:block md:col-span-1 bg-[#F6FBFF] rounded-2xl shadow-sm p-6 sticky top-24 h-fit">
            <ul className="space-y-4  text-lg font-medium">
              {SIDEBAR_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-[#759CC9]">{link.label}</a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden fixed bottom-6 right-6 bg-[#759CC9] text-white p-4 rounded-full shadow-lg z-30"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Dark Overlay */}
          {sidebarOpen && (
            <div
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 opacity-100 transition-opacity duration-300"
            />
          )}

          {/* Mobile Sidebar */}
          <aside
            className={`fixed top-0 left-0 h-full w-72 bg-white/95 backdrop-blur-md z-50 shadow-2xl border-r border-gray-200 transform transition-transform duration-300 ease-in-out rounded-r-2xl ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="p-5 flex justify-between items-center border-b border-gray-200">
              <Image src="/images/logo-footer.svg" alt="Booqly" width={100} height={30} />
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition flex items-center justify-center group"
              >
                <svg
                  className="w-6 h-6 text-gray-700 group-hover:text-[#759CC9] transition"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="mt-6 px-6 space-y-3 overflow-y-auto h-[calc(100%-70px)]">
              {SIDEBAR_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setSidebarOpen(false)}
                  className="block  hover:text-[#759CC9] font-medium transition"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-8">

            {/* 1. Scope */}
            <div id="scope" className="bg-[#F6FBFF] p-6 md:p-10 rounded-2xl shadow-sm">
              <h2 className="text-xl md:text-2xl font-bold  mb-3">1. Scope of this Policy</h2>
              <p className="text-[#1E1E1E] text-sm md:text-lg leading-relaxed font-light">
                This Policy governs information collected via our mobile app, website, customer service
                interactions, marketing efforts, and third-party integrations. It does not apply to third-party
                services, websites, or social media platforms linked through our Platform. Please refer to their
                privacy policies directly.
              </p>
            </div>

            {/* 2. Eligibility */}
            <div id="eligibility" className="bg-[#F6FBFF] p-6 md:p-10 rounded-2xl shadow-sm">
              <h2 className="text-xl md:text-2xl font-bold  mb-3">2. Eligibility</h2>
              <ul className="list-disc list-inside text-[#1E1E1E] text-sm md:text-lg leading-relaxed space-y-1 font-light">
                <li>You must be at least 18 years old to create an account or use the Platform.</li>
                <li>Booqly requires government-issued ID and/or business verification before any booking or communication can occur.</li>
                <li>By using Booqly, you represent and warrant that all information provided is truthful and accurate.</li>
              </ul>
            </div>

            {/* 3. Data Collection */}
            <div id="data-collection" className="bg-[#F6FBFF] p-6 md:p-10 rounded-2xl shadow-sm">
              <h2 className="text-xl md:text-2xl font-bold  mb-3">3. Data Collection</h2>
              <p className="text-[#1E1E1E] text-sm md:text-lg leading-relaxed mb-4 font-light">
                We collect information about you in several ways:
              </p>

              <h3 className="font-semibold  mb-2">3.1 Information You Provide Directly</h3>
              <ul className="list-disc list-inside text-[#1E1E1E] text-sm md:text-lg leading-relaxed mb-4 space-y-1 font-light">
                <li>Name, email address, phone number, profile photo, and password</li>
                <li>Business name, EIN, licenses, and verification documentation (if applicable)</li>
                <li>Government-issued ID (required before booking, chatting, or accepting clients)</li>
                <li>Social media handles (e.g., Instagram, TikTok)</li>
                <li>Payment data (via Stripe, Apple/Google Pay; we do not store full card details)</li>
                <li>Internal chat messages and photo uploads</li>
                <li>Booking history, subscription details, service preferences</li>
              </ul>

              <h3 className="font-semibold  mb-2">3.2 Information We Collect Automatically</h3>
              <ul className="list-disc list-inside text-[#1E1E1E] text-sm md:text-lg leading-relaxed mb-4 space-y-1 font-light">
                <li>Device type, IP address, browser type, OS, and crash logs</li>
                <li>App usage data (e.g., viewed pages, booking interactions, referral activity)</li>
                <li>Location data (if permissions are granted)</li>
                <li>Cookies, beacons, and analytics identifiers</li>
              </ul>

              <h3 className="font-semibold  mt-4 mb-2">3.3 Information From Third Parties</h3>
              <ul className="list-disc list-inside text-[#1E1E1E] text-sm md:text-lg leading-relaxed space-y-1 font-light">
                <li>Social media APIs (Instagram/TikTok for profile content)</li>
                <li>Google integrations (for review sync, calendar access)</li>
                <li>Payment processors</li>
              </ul>
            </div>

            {/* 4. User Accounts */}
            <section id="user-accounts" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">4. User Accounts</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                When you create an account with us, you must provide information that is accurate, complete,
                and current at all times. Failure to do so constitutes a breach of the Terms, which may result in
                immediate termination of your account.
              </p>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-6">
                You are responsible for safeguarding the password that you use to access the Service and for
                any activities or actions under your password.
              </p>

              <h3 className="font-semibold mb-3">4.1 Definitions</h3>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>
                  Client: An individual who books or seeks beauty services through Booqly.
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>
                      Guest User: An unauthenticated visitor who can browse the Booqly platform,
                      services, and profiles in view-only mode, but must create an account to book
                      appointments or interact with features.
                    </li>
                    <li>
                      Referred Client: A client who joins Booqly using a professional&apos;s custom referral
                      code, granting them free access to book exclusively with that specific provider
                      unless they upgrade to a paid client subscription ($4.99/month) for full app
                      access.
                    </li>
                  </ul>
                </li>
                <li>Solo Beauty Professional: A verified beauty service provider who offers services independently on Booqly.</li>
                <li>Salon Suite Owner: A business entity that operates a team-based suite, managing multiple professionals under one account.</li>
                <li>Team Member: A beauty professional working under a Salon Suite Owner.</li>
              </ul>

              <h3 className="font-semibold mb-3">4.2 Account Registration &amp; Verification</h3>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                All users must register with a valid name, email address, and phone number. Before booking
                appointments or accepting clients, users must complete baseline identity verification:
              </p>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>
                  Clients &amp; Referred Clients: Must submit a valid government-issued photo ID to unlock
                  booking access and earn a public Verified Member badge.
                </li>
                <li>
                  Service Providers (includes Solo Beauty Professionals, Salon Suite Owners, and Team
                  Members): All providers must complete baseline verification to accept clients, and may
                  submit additional credentials to earn public trust badges on their profile:
                  <ul className="list-disc list-inside ml-6 mt-2 space-y-2">
                    <li>
                      Solo Beauty Professionals: Must submit a valid government-issued photo ID as a baseline
                      (Identity Verified – internal only). Professionals may optionally upload state licenses
                      (Verified Professional), business documents such as an EIN or LLC (Verified Business),
                      or both (Verified Pro+) to display public badges.
                    </li>
                    <li>
                      Salon Suite Owners: Must submit valid business documents (such as an EIN or
                      LLC) to manage a suite account and earn a public Suite Owner badge.
                    </li>
                    <li>
                      Team Members: Must submit a valid government-issued photo ID to join a suite
                      (Verified Team Member), with the option to upload state licenses to earn a
                      Verified Team Pro badge.
                    </li>
                  </ul>
                </li>
              </ul>

              <h3 className="font-semibold mb-4">Verification &amp; Badge Chart</h3>
              <div className="overflow-x-auto mb-6">
                <table className="w-full min-w-[670px] border-collapse border border-black text-sm">
                  <thead>
                    <tr>
                      {BADGE_CHART_HEADERS.map((header) => (
                        <th
                          key={header}
                          className="border border-black bg-[#9E9E9E] px-2.5 py-3 text-center font-bold text-black"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {BADGE_CHART_ROWS.map((row, index) => {
                      const hasUserType = row[0].trim().length > 0;
                      return (
                        <tr key={index}>
                          <td
                            className={`border border-black px-2.5 py-3 text-center align-middle text-black ${
                              hasUserType ? 'bg-[#B8D4E8] font-bold' : 'bg-white'
                            }`}
                          >
                            {row[0]}
                          </td>
                          <td className="border border-black bg-white px-2.5 py-3 text-left align-middle text-black">
                            {row[1]}
                          </td>
                          <td className="border border-black bg-[#F5C6D0] px-2.5 py-3 text-center align-middle font-bold text-black">
                            {row[2]}
                          </td>
                          <td className="border border-black bg-white px-2.5 py-3 text-center align-middle text-black">
                            {row[3]}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <h3 className="font-semibold mb-3">Key Verification Rules</h3>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                Booqly reserves the right to approve, deny, or suspend accounts based on verification, behavior,
                or policy violations.
              </p>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>All IDs, licenses, and business documents are processed automatically</li>
                <li>Manual review occurs only when flagged (sent to support@booqlyapp.com)</li>
                <li>
                  Public badges: Verified Member, Verified Professional, Verified Business, Verified Pro+,
                  Suite Owner, Verified Team Member, Verified Team Pro
                </li>
                <li>Private badge: Identity Verified (used internally for safety &amp; compliance)</li>
              </ul>
            </section>

            {/* 5. Subscription & Payment Terms */}
            <section id="subscription" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">5. Subscription &amp; Payment Terms</h2>

              <h3 className="font-semibold mb-3">5.1 Client Plans:</h3>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>Referral Plan: Unlimited bookings with referred providers only.</li>
                <li>$4.99/month Plan: Unlimited booking, chat, favorites, personalized portfolio.</li>
              </ul>

              <h3 className="font-semibold mb-3">5.2 Provider Plans:</h3>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-2">Solo Providers:</p>
              <ul className="list-disc list-inside ml-4 text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>Basic: $14.99/month</li>
                <li>Pro: $29.99/month</li>
                <li>Premium: $49.99/month</li>
                <li>Includes 30-day free trial</li>
              </ul>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-2">Salon Suite Owners:</p>
              <ul className="list-disc list-inside ml-4 text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>Starter Suite (1–3 members): $49.99/month</li>
                <li>Growing Suite (4–7): $74.99/month</li>
                <li>Pro Suite (8–12): $99.99/month</li>
                <li>Elite Suite (13–20): $149.99/month</li>
                <li>Includes 30-day free trial</li>
              </ul>

              <h3 className="font-semibold mb-3">5.3 Billing &amp; Cancellations:</h3>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>All subscriptions renew automatically on a monthly or yearly basis.</li>
                <li>Subscription fees are charged monthly and are non-refundable.</li>
                <li>
                  A 1.5% platform commission applies to all bookings. All payments are processed
                  securely through our payment partners.
                </li>
                <li>
                  You may cancel your subscription at any time directly within the Booqly app. Please
                  note that cancellations take effect at the end of the current billing cycle, and
                  partial refunds are not issued for unused time.
                </li>
              </ul>

              <h3 className="font-semibold mb-3">5.4 Payments &amp; Fees</h3>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>
                  Payments may be collected via Booqly directly or processed securely through Stripe
                  or Apple/Google Pay.
                </li>
                <li>Users may be asked to enter their card details to complete a booking or subscription.</li>
                <li>
                  Booqly does not store full card numbers or CVV codes. All payment data is
                  encrypted per PCI compliance standards.
                </li>
              </ul>
            </section>

            {/* 6. Booking, Cancellations, and No-Shows */}
            <section id="booking" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">6. Booking, Cancellations, and No-Shows</h2>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>Clients must follow the cancellation policies set by the individual provider.</li>
                <li>Providers may charge deposits and/or no-show fees.</li>
                <li>
                  Booqly is not responsible for missed appointments, service dissatisfaction, or payment
                  disputes between users.
                </li>
              </ul>
            </section>

            {/* 7. Communication, Reviews & Ratings */}
            <section id="communication" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">7. Communication, Reviews &amp; Ratings</h2>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>
                  Each party may send up to three (3) initial messages to the other without a response.
                  Once the recipient accepts or replies, unlimited chat is enabled.
                </li>
                <li>Clients and providers may review each other after appointments.</li>
                <li>Fake reviews, spam, or harassment may lead to account termination.</li>
              </ul>
            </section>

            {/* 8. Referral System */}
            <section id="referral" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">8. Referral System</h2>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>
                  Referral users must upgrade to access additional providers, unlimited chat, or
                  advanced features.
                </li>
                <li>All referral user’s behavior is monitored and tracked to prevent misuse.</li>
              </ul>
            </section>

            {/* 9. Platform Tools & Integrations */}
            <section id="platform-tools" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">9. Platform Tools &amp; Integrations</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                Booqly provides various built-in features and third-party integrations—including, but not limited
                to, in-app chat with media uploads, location-based discovery (such as Google Maps), waitlists,
                analytics, notifications, and calendar syncing.
              </p>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>
                  Availability &amp; Updates: Features vary by account role and subscription tier. Booqly may
                  update, modify, or discontinue any tool at any time without liability.
                </li>
                <li>
                  Third-Party Services: Integrations (including mapping, payments, SMS/email, and
                  calendars) are governed by the third party’s own terms. Booqly is not responsible for
                  third-party outages, data handling, or inaccuracies.
                </li>
                <li>
                  No Guarantees: Tools like notifications, calendar syncs, and analytics are provided for
                  convenience only. Booqly is not liable for missed appointments, sync errors, or delayed
                  messages.
                </li>
                <li>
                  User Content: You are solely responsible for any messages or media you upload
                  through internal chat, and Booqly reserves the right to remove content that violates our
                  policies.
                </li>
              </ul>
            </section>

            {/* 10. Content, Data & Intellectual Property */}
            <section id="content-ip" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">10. Content, Data &amp; Intellectual Property</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                All software, branding, designs, features, text, and technology on Booqly belong exclusively to
                Booqly LLC or its licensors and are protected by intellectual property laws.
              </p>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>
                  Restricted Actions: You may not copy, modify, distribute, sell, or reverse engineer any
                  part of the platform, nor use bots, scrapers, or automated tools to access or extract
                  Booqly data.
                </li>
                <li>
                  User Content License: You retain ownership of the photos, portfolios, reviews, and
                  media you upload to Booqly. However, by uploading content, you grant Booqly LLC a
                  worldwide, royalty-free, non-exclusive license to host, display, reproduce, and promote
                  that content to operate and market the platform.
                </li>
                <li>
                  Content Responsibility: You confirm that you own or have permission to upload all
                  content you share, and Booqly reserves the right to remove any content that infringes on
                  third-party rights or violates our policies.
                </li>
              </ul>
            </section>

            {/* 11. Prohibited Activities */}
            <section id="prohibited" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">11. Prohibited Activities</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                You may not use Booqly for any illegal or unauthorized purpose, and you agree to comply with
                all applicable laws and regulations. Specifically, you agree not to:
              </p>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>
                  Bypass Verification or Rules: Submit false IDs, licenses, or business documents,
                  impersonate another person or business, or circumvent ID verification and referral code
                  limitations.
                </li>
                <li>
                  Circumvent Fees or Payments: Take bookings or payments off-platform to avoid
                  Booqly fees, or engage in fraudulent bookings, chargebacks, or payment activity.
                </li>
                <li>
                  Offer Restricted Services: Use Booqly to offer, promote, or request services unrelated
                  to beauty, or any unsafe, unlicensed (where required by law), or unlawful services.
                </li>
                <li>
                  Abuse or Harm Users: Harass, threaten, discriminate against, or spam other users, or
                  upload explicit, offensive, or inappropriate content.
                </li>
                <li>
                  Manipulate the Platform: Post fake reviews, manipulate ratings or analytics, or interfere
                  with Booqly’s systems and security.
                </li>
              </ul>
              <p className="text-[#1E1E1E] font-light leading-relaxed">
                Violating these rules may result in content removal, account suspension, permanent termination,
                and forfeiture of funds or payouts where permitted by law.
              </p>
            </section>

            {/* 12. Limitation of Liability & Disclaimer */}
            <section id="liability" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">12. Limitation of Liability &amp; Disclaimer</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                Booqly operates strictly as an online booking marketplace and does not employ Service
                Professionals, own salons, or provide beauty services. The Platform is provided “as is” and
                “as available,” without warranties or guarantees of uptime, bookings, revenue, or
                uninterrupted performance.
              </p>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-4">
                To the fullest extent permitted by law, Booqly LLC, its directors, employees, partners,
                agents, and affiliates are not liable for any indirect, incidental, special, consequential, or
                punitive damages—including loss of profits, data, goodwill, or intangible losses—or for:
              </p>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2 mb-4">
                <li>
                  Service Outcomes &amp; Safety: Quality, safety, licensing, or legality of any beauty service,
                  including injuries, allergic reactions, property damage, or dissatisfaction.
                </li>
                <li>
                  User Conduct &amp; Disputes: Miscommunications, cancellations, no-shows, or payment
                  and deposit disputes between Users.
                </li>
                <li>
                  Reputation &amp; Income: Loss of income, clients, or reputation from reviews, ratings, or
                  account suspension.
                </li>
                <li>
                  Technical &amp; Sync Issues: Booking errors, calendar sync failures, delayed notifications,
                  or third-party outages.
                </li>
              </ul>
              <p className="text-[#1E1E1E] font-light leading-relaxed">
                In no event shall Booqly LLC’s total liability to you for any claim exceed the total platform
                fees you paid to Booqly in the three (3) months preceding the claim (or $50 USD if no
                fees were paid).
              </p>
            </section>

            {/* 13. Termination */}
            <section id="termination" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">13. Termination</h2>
              <ul className="list-disc list-inside text-[#1E1E1E] font-light leading-relaxed space-y-2">
                <li>
                  By User: You may delete your account anytime in settings. Deletion does not
                  automatically refund active subscriptions or cancel owed payments.
                </li>
                <li>
                  By Booqly: We may suspend or terminate your account immediately, without prior
                  notice or liability, for any reason—including violating these Terms, failing verification, or
                  engaging in harassment, fraud, or abuse.
                </li>
                <li>
                  Effect of Termination: Your access ends immediately, upcoming appointments may be
                  canceled, and Booqly may hold pending payouts if fraud or policy violations are
                  suspected. Disclaimers, IP rights, and liability limits survive termination.
                </li>
              </ul>
            </section>

            {/* 14. Business Transfers */}
            <section id="business-transfers" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">14. Business Transfers</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed">
                If Booqly LLC is involved in a sale, merger, or acquisition, user data may be transferred as part
                of that transaction. You will be notified via email or in-app alert if such a change occurs.
              </p>
            </section>

            {/* 15. Aggregated or De-Identified Data */}
            <section id="aggregated-data" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">15. Aggregated or De-Identified Data</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed">
                We may use and share anonymized, aggregated data for analytics, market research,
                performance reports, or platform improvements. This data will never identify individual users.
              </p>
            </section>

            {/* 16. Governing Law */}
            <section id="governing-law" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">16. Governing Law</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed">
                These Terms are governed by the laws of the State of Georgia, without regard to conflict of
                law principles. Any legal disputes arising from these Terms or your use of Booqly shall be
                resolved exclusively in the state or federal courts located in Henry County, Georgia.
              </p>
            </section>

            {/* 17. Modifications to Terms */}
            <section id="modifications" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">17. Modifications to Terms</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed">
                We reserve the right to update or replace these Terms at any time. We will notify you of changes
                by posting the revised Terms in the app with an updated &quot;Effective Date&quot; or by sending an
                email/app alert. Continued use of Booqly after updates take effect constitutes acceptance of the
                new Terms.
              </p>
            </section>

            {/* 18. Contact Information */}
            <section id="contact" className="bg-white rounded-2xl p-8">
              <h2 className="text-2xl font-bold  mb-4">18. Contact Information</h2>
              <p className="text-[#1E1E1E] font-light leading-relaxed mb-2">For questions or support:</p>
              <p className="text-[#1E1E1E] font-light leading-relaxed">support@booqlyapp.com</p>
              <p className="text-[#1E1E1E] font-light leading-relaxed">2086 Jodeco Road #1009</p>
              <p className="text-[#1E1E1E] font-light leading-relaxed">McDonough, GA 30253</p>
              <p className="text-[#1E1E1E] font-light leading-relaxed">United States</p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}

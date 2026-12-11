// Booqly Terms and Conditions: page text.
// Generated from the original terms.html so the legal wording is unchanged. Edit the text here.

/** Headline, effective date and intro paragraphs (inside the dark hero). */
export function TermsIntro() {
  return (
    <div style={{ position: "relative", zIndex: "2", paddingTop: "56px" }}>
      <span className="kicker" style={{ color: "#E0A3BD" }}>
        Legal
      </span>
      <h1 className="h1 serif">
        Terms and <span className="it">Conditions.</span>
      </h1>
      <span className="eff">
        Effective date: <b>November 23, 2026</b>
      </span>
      <p className="lead">
        Welcome to Booqly! These Terms of Service (“Terms”) constitute a legally binding agreement between you and Booqly LLC (“Booqly,”
        “we,” “our,” or “us”) and govern your access to and use of the Booqly mobile and web applications, websites, products, services, and
        technologies (collectively, the “Platform”).
      </p>
      <p className="lead" style={{ marginTop: "12px" }}>
        By creating an account or using any part of the Platform, you confirm that you have read, understood, and agreed to these Terms and
        our Privacy Policy.
      </p>
    </div>
  );
}

/** "Jump to a section" dropdown, shown on phones instead of the sidebar. */
export function MobileToc() {
  return (
    <details className="mtoc">
      <summary>
        Jump to a section{" "}
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6"></path>
        </svg>
      </summary>
      <nav aria-label="Sections">
        <a href="#t1">
          <i>1</i>Scope
        </a>
        <a href="#t2">
          <i>2</i>Eligibility
        </a>
        <a href="#t3">
          <i>3</i>Data Collection
        </a>
        <a href="#t4">
          <i>4</i>User Accounts
        </a>
        <a href="#t5">
          <i>5</i>Subscription &amp; Payment
        </a>
        <a href="#t6">
          <i>6</i>Booking &amp; Cancellations
        </a>
        <a href="#t7">
          <i>7</i>Communication &amp; Reviews
        </a>
        <a href="#t8">
          <i>8</i>Referral System
        </a>
        <a href="#t9">
          <i>9</i>Platform Tools
        </a>
        <a href="#t10">
          <i>10</i>Content &amp; IP
        </a>
        <a href="#t11">
          <i>11</i>Prohibited Activities
        </a>
        <a href="#t12">
          <i>12</i>Limitation of Liability
        </a>
        <a href="#t13">
          <i>13</i>Termination
        </a>
        <a href="#t14">
          <i>14</i>Business Transfers
        </a>
        <a href="#t15">
          <i>15</i>Aggregated Data
        </a>
        <a href="#t16">
          <i>16</i>Governing Law
        </a>
        <a href="#t17">
          <i>17</i>Modifications
        </a>
        <a href="#t18">
          <i>18</i>Contact
        </a>
      </nav>
    </details>
  );
}

/** All 18 sections. */
export function TermsSections() {
  return (
    <div className="tsecs">
      <section className="tsec" id="t1">
        <h2>
          <i>1</i>Scope of this Policy
        </h2>
        <p>
          This Policy governs information collected via our mobile app, website, customer service interactions, marketing efforts, and
          third-party integrations. It does not apply to third-party services, websites, or social media platforms linked through our
          Platform. Please refer to their privacy policies directly.
        </p>
      </section>
      <section className="tsec" id="t2">
        <h2>
          <i>2</i>Eligibility
        </h2>
        <ul>
          <li>You must be at least 18 years old to create an account or use the Platform.</li>
          <li>Booqly requires government-issued ID and/or business verification before any booking or communication can occur.</li>
          <li>By using Booqly, you represent and warrant that all information provided is truthful and accurate.</li>
        </ul>
      </section>
      <section className="tsec" id="t3">
        <h2>
          <i>3</i>Data Collection
        </h2>
        <p>We collect information about you in several ways:</p>
        <h3>3.1 Information You Provide Directly</h3>
        <ul>
          <li>Name, email address, phone number, profile photo, and password</li>
          <li>Business name, EIN, licenses, and verification documentation (if applicable)</li>
          <li>Government-issued ID (required before booking, chatting, or accepting clients)</li>
          <li>Social media handles (e.g., Instagram, TikTok)</li>
          <li>Payment data (via Stripe, Apple/Google Pay; we do not store full card details)</li>
          <li>Internal chat messages and photo uploads</li>
          <li>Booking history, subscription details, service preferences</li>
        </ul>
        <h3>3.2 Information We Collect Automatically</h3>
        <ul>
          <li>Device type, IP address, browser type, OS, and crash logs</li>
          <li>App usage data (e.g., viewed pages, booking interactions, referral activity)</li>
          <li>Location data (if permissions are granted)</li>
          <li>Cookies, beacons, and analytics identifiers</li>
        </ul>
        <h3>3.3 Information From Third Parties</h3>
        <ul>
          <li>Social media APIs (Instagram/TikTok for profile content)</li>
          <li>Google integrations (for review sync, calendar access)</li>
          <li>Payment processors</li>
        </ul>
      </section>
      <section className="tsec" id="t4">
        <h2>
          <i>4</i>User Accounts
        </h2>
        <p>
          When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to
          do so constitutes a breach of the Terms, which may result in immediate termination of your account.
        </p>
        <p>
          You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your
          password.
        </p>
        <h3>4.1 Definitions</h3>
        <ul>
          <li>
            <b>Client:</b> An individual who books or seeks beauty services through Booqly.
          </li>
          <li>
            <b>Guest User:</b> An unauthenticated visitor who can browse the Booqly platform, services, and profiles in view-only mode, but
            must create an account to book appointments or interact with features.
          </li>
          <li>
            <b>Referred Client:</b> A client who joins Booqly using a professional’s custom referral code, granting them free access to book
            exclusively with that specific provider unless they upgrade to a paid client subscription ($4.99/month) for full app access.
          </li>
          <li>
            <b>Solo Beauty Professional:</b> A verified beauty service provider who offers services independently on Booqly.
          </li>
          <li>
            <b>Salon Suite Owner:</b> A business entity that operates a team-based suite, managing multiple professionals under one account.
          </li>
          <li>
            <b>Team Member:</b> A beauty professional working under a Salon Suite Owner.
          </li>
        </ul>
        <h3>4.2 Account Registration &amp; Verification</h3>
        <p>
          All users must register with a valid name, email address, and phone number. Before booking appointments or accepting clients,
          users must complete baseline identity verification:
        </p>
        <ul>
          <li>
            <b>Clients &amp; Referred Clients:</b> Must submit a valid government-issued photo ID to unlock booking access and earn a public
            Verified Member badge.
          </li>
          <li>
            <b>Service Providers (includes Solo Beauty Professionals, Salon Suite Owners, and Team Members):</b> All providers must complete
            baseline verification to accept clients, and may submit additional credentials to earn public trust badges on their profile:
          </li>
        </ul>
        <ul className="nested">
          <li>
            <b>Solo Beauty Professionals:</b> Must submit a valid government-issued photo ID as a baseline (Identity Verified – internal
            only). Professionals may optionally upload state licenses (Verified Professional), business documents such as an EIN or LLC
            (Verified Business), or both (Verified Pro+) to display public badges.
          </li>
          <li>
            <b>Salon Suite Owners:</b> Must submit valid business documents (such as an EIN or LLC) to manage a suite account and earn a
            public Suite Owner badge.
          </li>
          <li>
            <b>Team Members:</b> Must submit a valid government-issued photo ID to join a suite (Verified Team Member), with the option to
            upload state licenses to earn a Verified Team Pro badge.
          </li>
        </ul>
        <h3>Verification &amp; Badge Chart</h3>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th>User type</th>
                <th>What they upload</th>
                <th>Status badge</th>
                <th>Badge visibility</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Clients</th>
                <td>Government-issued photo ID</td>
                <td>
                  <span className="bdg">Verified Member</span>
                </td>
                <td>Public</td>
              </tr>
              <tr>
                <th rowSpan={4}>Solo Beauty Professionals</th>
                <td>ID only</td>
                <td>
                  <span className="bdg priv">Identity Verified</span>
                </td>
                <td>Private (internal use)</td>
              </tr>
              <tr>
                <td>License(s) from dropdown (e.g., cosmetology, esthetics, etc)</td>
                <td>
                  <span className="bdg">Verified Professional</span>
                </td>
                <td>Public</td>
              </tr>
              <tr>
                <td>Business documents (EIN, LLC, etc)</td>
                <td>
                  <span className="bdg">Verified Business</span>
                </td>
                <td>Public</td>
              </tr>
              <tr>
                <td>License + business docs</td>
                <td>
                  <span className="bdg">Verified Pro+</span>
                </td>
                <td>Public</td>
              </tr>
              <tr>
                <th>Salon Suite Owners</th>
                <td>Business documents (EIN, LLC, etc)</td>
                <td>
                  <span className="bdg">Suite Owner</span>
                </td>
                <td>Public</td>
              </tr>
              <tr>
                <th rowSpan={2}>Team Members (under suite)</th>
                <td>ID only</td>
                <td>
                  <span className="bdg">Verified Team Member</span>
                </td>
                <td>Public</td>
              </tr>
              <tr>
                <td>License(s) from dropdown (e.g., cosmetology, esthetics, etc)</td>
                <td>
                  <span className="bdg">Verified Team Pro</span>
                </td>
                <td>Public</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Key Verification Rules</h3>
        <p>Booqly reserves the right to approve, deny, or suspend accounts based on verification, behavior, or policy violations.</p>
        <ul>
          <li>All IDs, licenses, and business documents are processed automatically</li>
          <li>Manual review occurs only when flagged (sent to support@booqlyapp.com)</li>
          <li>
            Public badges: Verified Member, Verified Professional, Verified Business, Verified Pro+, Suite Owner, Verified Team Member,
            Verified Team Pro
          </li>
          <li>Private badge: Identity Verified (used internally for safety &amp; compliance)</li>
        </ul>
      </section>
      <section className="tsec" id="t5">
        <h2>
          <i>5</i>Subscription &amp; Payment Terms
        </h2>
        <h3>5.1 Client Plans</h3>
        <div className="pgrid">
          <div className="pcard">
            <span>Referral Plan</span>
            <b>Free</b>
            <small>Unlimited bookings with referred providers only.</small>
          </div>
          <div className="pcard">
            <span>Monthly Plan</span>
            <b>
              $4.99<i>/month</i>
            </b>
            <small>Unlimited booking, chat, favorites, personalized portfolio.</small>
          </div>
        </div>
        <h3>5.2 Provider Plans</h3>
        <div className="pgrid three">
          <div className="pcard">
            <span>Solo · Basic</span>
            <b>
              $14.99<i>/month</i>
            </b>
          </div>
          <div className="pcard">
            <span>Solo · Pro</span>
            <b>
              $29.99<i>/month</i>
            </b>
          </div>
          <div className="pcard">
            <span>Solo · Premium</span>
            <b>
              $49.99<i>/month</i>
            </b>
          </div>
        </div>
        <p className="note">Solo provider plans include a 30-day free trial.</p>
        <div className="pgrid four">
          <div className="pcard">
            <span>Starter Suite · 1–3 members</span>
            <b>
              $49.99<i>/month</i>
            </b>
          </div>
          <div className="pcard">
            <span>Growing Suite · 4–7</span>
            <b>
              $74.99<i>/month</i>
            </b>
          </div>
          <div className="pcard">
            <span>Pro Suite · 8–12</span>
            <b>
              $99.99<i>/month</i>
            </b>
          </div>
          <div className="pcard">
            <span>Elite Suite · 13–20</span>
            <b>
              $149.99<i>/month</i>
            </b>
          </div>
        </div>
        <p className="note">Salon suite plans include a 30-day free trial.</p>
        <h3>5.3 Billing &amp; Cancellations</h3>
        <ul>
          <li>All subscriptions renew automatically on a monthly or yearly basis.</li>
          <li>Subscription fees are charged monthly and are non-refundable.</li>
          <li>A 1.5% platform commission applies to all bookings. All payments are processed securely through our payment partners.</li>
          <li>
            You may cancel your subscription at any time directly within the Booqly app. Please note that cancellations take effect at the
            end of the current billing cycle, and partial refunds are not issued for unused time.
          </li>
        </ul>
        <h3>5.4 Payments &amp; Fees</h3>
        <ul>
          <li>Payments may be collected via Booqly directly or processed securely through Stripe or Apple/Google Pay.</li>
          <li>Users may be asked to enter their card details to complete a booking or subscription.</li>
          <li>Booqly does not store full card numbers or CVV codes. All payment data is encrypted per PCI compliance standards.</li>
        </ul>
      </section>
      <section className="tsec" id="t6">
        <h2>
          <i>6</i>Booking, Cancellations, and No-Shows
        </h2>
        <ul>
          <li>Clients must follow the cancellation policies set by the individual provider.</li>
          <li>Providers may charge deposits and/or no-show fees.</li>
          <li>Booqly is not responsible for missed appointments, service dissatisfaction, or payment disputes between users.</li>
        </ul>
      </section>
      <section className="tsec" id="t7">
        <h2>
          <i>7</i>Communication, Reviews &amp; Ratings
        </h2>
        <p>
          Each party may send up to three (3) initial messages to the other without a response. Once the recipient accepts or replies,
          unlimited chat is enabled.
        </p>
        <p>Clients and providers may review each other after appointments.</p>
        <ul>
          <li>Fake reviews, spam, or harassment may lead to account termination.</li>
        </ul>
      </section>
      <section className="tsec" id="t8">
        <h2>
          <i>8</i>Referral System
        </h2>
        <ul>
          <li>Referral users must upgrade to access additional providers, unlimited chat, or advanced features.</li>
          <li>All referral user’s behavior is monitored and tracked to prevent misuse.</li>
        </ul>
      </section>
      <section className="tsec" id="t9">
        <h2>
          <i>9</i>Platform Tools &amp; Integrations
        </h2>
        <p>
          Booqly provides various built-in features and third-party integrations—including, but not limited to, in-app chat with media
          uploads, location-based discovery (such as Google Maps), waitlists, analytics, notifications, and calendar syncing.
        </p>
        <ul>
          <li>
            <b>Availability &amp; Updates:</b> Features vary by account role and subscription tier. Booqly may update, modify, or
            discontinue any tool at any time without liability.
          </li>
          <li>
            <b>Third-Party Services:</b> Integrations (including mapping, payments, SMS/email, and calendars) are governed by the third
            party’s own terms. Booqly is not responsible for third-party outages, data handling, or inaccuracies.
          </li>
          <li>
            <b>No Guarantees:</b> Tools like notifications, calendar syncs, and analytics are provided for convenience only. Booqly is not
            liable for missed appointments, sync errors, or delayed messages.
          </li>
          <li>
            <b>User Content:</b> You are solely responsible for any messages or media you upload through internal chat, and Booqly reserves
            the right to remove content that violates our policies.
          </li>
        </ul>
      </section>
      <section className="tsec" id="t10">
        <h2>
          <i>10</i>Content, Data &amp; Intellectual Property
        </h2>
        <p>
          All software, branding, designs, features, text, and technology on Booqly belong exclusively to Booqly LLC or its licensors and
          are protected by intellectual property laws.
        </p>
        <ul>
          <li>
            <b>Restricted Actions:</b> You may not copy, modify, distribute, sell, or reverse engineer any part of the platform, nor use
            bots, scrapers, or automated tools to access or extract Booqly data.
          </li>
          <li>
            <b>User Content License:</b> You retain ownership of the photos, portfolios, reviews, and media you upload to Booqly. However,
            by uploading content, you grant Booqly LLC a worldwide, royalty-free, non-exclusive license to host, display, reproduce, and
            promote that content to operate and market the platform.
          </li>
          <li>
            <b>Content Responsibility:</b> You confirm that you own or have permission to upload all content you share, and Booqly reserves
            the right to remove any content that infringes on third-party rights or violates our policies.
          </li>
        </ul>
      </section>
      <section className="tsec" id="t11">
        <h2>
          <i>11</i>Prohibited Activities
        </h2>
        <p>
          You may not use Booqly for any illegal or unauthorized purpose, and you agree to comply with all applicable laws and regulations.
          Specifically, you agree not to:
        </p>
        <ul>
          <li>
            <b>Bypass Verification or Rules:</b> Submit false IDs, licenses, or business documents, impersonate another person or business,
            or circumvent ID verification and referral code limitations.
          </li>
          <li>
            <b>Circumvent Fees or Payments:</b> Take bookings or payments off-platform to avoid Booqly fees, or engage in fraudulent
            bookings, chargebacks, or payment activity.
          </li>
          <li>
            <b>Offer Restricted Services:</b> Use Booqly to offer, promote, or request services unrelated to beauty, or any unsafe,
            unlicensed (where required by law), or unlawful services.
          </li>
          <li>
            <b>Abuse or Harm Users:</b> Harass, threaten, discriminate against, or spam other users, or upload explicit, offensive, or
            inappropriate content.
          </li>
          <li>
            <b>Manipulate the Platform:</b> Post fake reviews, manipulate ratings or analytics, or interfere with Booqly’s systems and
            security.
          </li>
        </ul>
        <p>
          Violating these rules may result in content removal, account suspension, permanent termination, and forfeiture of funds or payouts
          where permitted by law.
        </p>
      </section>
      <section className="tsec" id="t12">
        <h2>
          <i>12</i>Limitation of Liability &amp; Disclaimer
        </h2>
        <p>
          Booqly operates strictly as an online booking marketplace and does not employ Service Professionals, own salons, or provide beauty
          services. The Platform is provided “as is” and “as available,” without warranties or guarantees of uptime, bookings, revenue, or
          uninterrupted performance.
        </p>
        <p>
          To the fullest extent permitted by law, Booqly LLC, its directors, employees, partners, agents, and affiliates are not liable for
          any indirect, incidental, special, consequential, or punitive damages—including loss of profits, data, goodwill, or intangible
          losses—or for:
        </p>
        <ul>
          <li>
            <b>Service Outcomes &amp; Safety:</b> Quality, safety, licensing, or legality of any beauty service, including injuries,
            allergic reactions, property damage, or dissatisfaction.
          </li>
          <li>
            <b>User Conduct &amp; Disputes:</b> Miscommunications, cancellations, no-shows, or payment and deposit disputes between Users.
          </li>
          <li>
            <b>Reputation &amp; Income:</b> Loss of income, clients, or reputation from reviews, ratings, or account suspension.
          </li>
          <li>
            <b>Technical &amp; Sync Issues:</b> Booking errors, calendar sync failures, delayed notifications, or third-party outages.
          </li>
        </ul>
        <p>
          In no event shall Booqly LLC’s total liability to you for any claim exceed the total platform fees you paid to Booqly in the three
          (3) months preceding the claim (or $50 USD if no fees were paid).
        </p>
      </section>
      <section className="tsec" id="t13">
        <h2>
          <i>13</i>Termination
        </h2>
        <ul>
          <li>
            <b>By User:</b> You may delete your account anytime in settings. Deletion does not automatically refund active subscriptions or
            cancel owed payments.
          </li>
          <li>
            <b>By Booqly:</b> We may suspend or terminate your account immediately, without prior notice or liability, for any
            reason—including violating these Terms, failing verification, or engaging in harassment, fraud, or abuse.
          </li>
          <li>
            <b>Effect of Termination:</b> Your access ends immediately, upcoming appointments may be canceled, and Booqly may hold pending
            payouts if fraud or policy violations are suspected. Disclaimers, IP rights, and liability limits survive termination.
          </li>
        </ul>
      </section>
      <section className="tsec" id="t14">
        <h2>
          <i>14</i>Business Transfers
        </h2>
        <p>
          If Booqly LLC is involved in a sale, merger, or acquisition, user data may be transferred as part of that transaction. You will be
          notified via email or in-app alert if such a change occurs.
        </p>
      </section>
      <section className="tsec" id="t15">
        <h2>
          <i>15</i>Aggregated or De-Identified Data
        </h2>
        <p>
          We may use and share anonymized, aggregated data for analytics, market research, performance reports, or platform improvements.
          This data will never identify individual users.
        </p>
      </section>
      <section className="tsec" id="t16">
        <h2>
          <i>16</i>Governing Law
        </h2>
        <p>
          These Terms are governed by the laws of the State of Georgia, without regard to conflict of law principles. Any legal disputes
          arising from these Terms or your use of Booqly shall be resolved exclusively in the state or federal courts located in Henry
          County, Georgia.
        </p>
      </section>
      <section className="tsec" id="t17">
        <h2>
          <i>17</i>Modifications to Terms
        </h2>
        <p>
          We reserve the right to update or replace these Terms at any time. We will notify you of changes by posting the revised Terms in
          the app with an updated “Effective Date” or by sending an email/app alert. Continued use of Booqly after updates take effect
          constitutes acceptance of the new Terms.
        </p>
      </section>
      <section className="tsec" id="t18">
        <h2>
          <i>18</i>Contact Information
        </h2>
        <p>For questions or support:</p>
        <div className="contact-card">
          <a href="mailto:support@booqlyapp.com">
            <span className="ic">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                <path d="m3 7 9 6 9-6"></path>
              </svg>
            </span>
            <span>
              <small>Email</small>support@booqlyapp.com
            </span>
          </a>
          <div>
            <span className="ic">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"></path>
                <circle cx="12" cy="10" r="2.5"></circle>
              </svg>
            </span>
            <span>
              <small>Address</small>2086 Jodeco Road #1009
              <br />
              McDonough, GA 30253
              <br />
              United States
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

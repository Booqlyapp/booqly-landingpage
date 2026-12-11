import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import Navbar from "@/components/navbar";
import Footer from "@/components/home/footer";
import { SITE } from "@/lib/site";
import "@/app/styles/terms.css";

export const metadata: Metadata = {
  title: "Privacy Policy · Booqly",
  description: "How Booqly collects, uses, and protects your personal information.",
  openGraph: {
    title: "Privacy Policy · Booqly",
    description: "How Booqly collects, uses, and protects your personal information.",
  },
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <div className="hero sub-hero">
        <div className="mesh" aria-hidden="true">
          <i />
          <i />
          <i />
          <div className="dots" />
        </div>
        <div className="wrap">
          <Navbar active="privacy" />
          <div style={{ position: "relative", zIndex: 2, paddingTop: 56 }}>
            <span className="kicker" style={{ color: "#E0A3BD" }}>
              Legal
            </span>
            <h1 className="h1 serif">
              Privacy <span className="it">Policy.</span>
            </h1>
            <span className="eff">
              Effective date: <b>January 1, 2025</b>
            </span>
            <p className="lead">How we collect, use, and protect your personal information on the Booqly platform.</p>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="terms" style={{ gridTemplateColumns: "1fr" }}>
          <div className="tsecs">
            <section className="tsec" id="p1">
              <h2>
                <i>01</i> Information We Collect
              </h2>
              <p>We collect information that you provide directly to us, including:</p>
              <ul>
                <li>Name, email address, phone number, and profile photo</li>
                <li>Government-issued ID for verification purposes</li>
                <li>Business information and licenses (for professionals)</li>
                <li>Payment information processed through secure third-party providers</li>
                <li>Booking history and preferences</li>
                <li>Messages and communications within the app</li>
              </ul>
            </section>

            <section className="tsec" id="p2">
              <h2>
                <i>02</i> How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Process bookings and payments</li>
                <li>Verify user identity and prevent fraud</li>
                <li>Send booking confirmations, reminders, and updates</li>
                <li>Respond to your comments and questions</li>
                <li>Analyze usage patterns and improve user experience</li>
              </ul>
            </section>

            <section className="tsec" id="p3">
              <h2>
                <i>03</i> Information Sharing
              </h2>
              <p>We do not sell your personal information. We may share your information with:</p>
              <ul>
                <li>Other users as necessary to facilitate bookings</li>
                <li>Service providers who assist in our operations</li>
                <li>Law enforcement when required by law</li>
                <li>Professional partners with your consent</li>
              </ul>
            </section>

            <section className="tsec" id="p4">
              <h2>
                <i>04</i> Data Security
              </h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information. However, no method of
                transmission over the Internet or electronic storage is 100% secure. We use encryption, secure servers, and regular security
                audits to protect your data.
              </p>
            </section>

            <section className="tsec" id="p5">
              <h2>
                <i>05</i> Your Rights
              </h2>
              <p>You have the right to:</p>
              <ul>
                <li>Access and update your personal information</li>
                <li>Request deletion of your account and data</li>
                <li>Opt-out of marketing communications</li>
                <li>Request a copy of your data</li>
                <li>Object to certain data processing activities</li>
              </ul>
            </section>

            <section className="tsec" id="p6">
              <h2>
                <i>06</i> Cookies and Tracking
              </h2>
              <p>
                We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct
                your browser to refuse all cookies or to indicate when a cookie is being sent.
              </p>
            </section>

            <section className="tsec" id="p7">
              <h2>
                <i>07</i> Children’s Privacy
              </h2>
              <p>
                Our service is intended for users aged 18 and older. We do not knowingly collect personal information from anyone under the age of
                18. If you become aware that a child has provided us with personal information, please contact us.
              </p>
            </section>

            <section className="tsec" id="p8">
              <h2>
                <i>08</i> Changes to This Policy
              </h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this
                page and updating the “Effective Date” at the top.
              </p>
            </section>

            <section className="tsec" id="p9">
              <h2>
                <i>09</i> Contact Us
              </h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at{" "}
                <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </SiteShell>
  );
}

import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import Navbar from "@/components/navbar";
import Contact from "@/components/home/contact";
import Footer from "@/components/home/footer";

export const metadata: Metadata = {
  title: "Contact · Booqly",
  description: "Questions, feedback or partnership requests? Send Booqly a message.",
  openGraph: {
    title: "Contact · Booqly",
    description: "Questions, feedback or partnership requests? Send Booqly a message.",
  },
};

export default function ContactPage() {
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
          <Navbar active="contact" />
          <div style={{ position: "relative", zIndex: 2, paddingTop: 56 }}>
            <span className="kicker" style={{ color: "#E0A3BD" }}>
              Contact
            </span>
            <h1 className="h1 serif">
              Let’s <span className="it">talk.</span>
            </h1>
            <p className="lead">Questions, feedback or partnership requests? We’ll get back to you.</p>
          </div>
        </div>
      </div>
      <Contact />
      <Footer />
    </SiteShell>
  );
}

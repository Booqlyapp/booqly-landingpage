import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import Navbar from "@/components/navbar";
import Footer from "@/components/home/footer";
import TermsToc from "./terms-toc";
import { MobileToc, TermsIntro, TermsSections } from "./terms-content";
import "@/app/styles/terms.css";

export const metadata: Metadata = {
  title: "Terms and Conditions · Booqly",
  description: "The terms and conditions for using the Booqly app and website.",
  openGraph: {
    title: "Terms and Conditions · Booqly",
    description: "The terms and conditions for using the Booqly app and website.",
  },
};

export default function TermsPage() {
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
          <Navbar active="terms" />
          <TermsIntro />
        </div>
      </div>

      <div className="wrap">
        <div className="terms">
          <TermsToc />
          <MobileToc />
          <TermsSections />
        </div>
      </div>

      <Footer />
    </SiteShell>
  );
}

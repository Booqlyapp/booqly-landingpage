import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import Navbar from "@/components/navbar";
import SubPlans from "@/components/home/sub-plans";
import DownloadCta from "@/components/home/download-cta";
import Footer from "@/components/home/footer";

export const metadata: Metadata = {
  title: "Pricing · Booqly",
  description: "Client, solo pro and salon suite subscription plans on Booqly.",
  openGraph: {
    title: "Pricing · Booqly",
    description: "Client, solo pro and salon suite subscription plans on Booqly.",
  },
};

export default function PricingPage() {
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
          <Navbar active="pricing" />
          <div style={{ position: "relative", zIndex: 2, paddingTop: 56 }}>
            <span className="kicker" style={{ color: "#E0A3BD" }}>
              Pricing
            </span>
            <h1 className="h1 serif">
              Plans that <span className="it">grow with you.</span>
            </h1>
            <p className="lead">Simple pricing for clients, solo professionals and salon suite owners.</p>
          </div>
        </div>
      </div>
      <SubPlans>
        <DownloadCta />
      </SubPlans>
      <Footer />
    </SiteShell>
  );
}

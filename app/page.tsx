import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import Hero from "@/components/home/hero";
import BookingSteps from "@/components/home/booking-steps";
import WhyYouLoveIt from "@/components/home/why-you-love-it";
import About, { TeamQuote } from "@/components/home/about";
import SubPlans from "@/components/home/sub-plans";
import DownloadCta from "@/components/home/download-cta";
import Contact from "@/components/home/contact";
import Footer from "@/components/home/footer";

export const metadata: Metadata = {
  title: "Booqly · Beauty booking made simple",
  description: "Book trusted, ID-verified beauty professionals near you, or grow your beauty business with bookings, payments and reviews in one app.",
  openGraph: {
    title: "Booqly · Beauty booking made simple",
    description: "Book trusted, ID-verified beauty professionals near you, or grow your beauty business with bookings, payments and reviews in one app.",
  },
};

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <BookingSteps />
      <WhyYouLoveIt>
        <About />
      </WhyYouLoveIt>
      <TeamQuote />
      <SubPlans>
        <DownloadCta />
      </SubPlans>
      <Contact />
      <Footer />
    </SiteShell>
  );
}

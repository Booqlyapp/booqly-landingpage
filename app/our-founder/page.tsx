import type { Metadata } from "next";
import SiteShell from "@/components/site-shell";
import Navbar from "@/components/navbar";
import DownloadCta from "@/components/home/download-cta";
import Footer from "@/components/home/footer";
import "@/app/styles/our-story.css";

export const metadata: Metadata = {
  title: "Our Story · Booqly",
  description: "How a layoff, a viral video and a dream became Booqly: a word from our founder.",
  openGraph: {
    title: "Our Story · Booqly",
    description: "How a layoff, a viral video and a dream became Booqly: a word from our founder.",
  },
};

export default function OurFounderPage() {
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
          <Navbar active="founder" />
          <div style={{ position: "relative", zIndex: 2, paddingTop: 56 }}>
            <span className="kicker" style={{ color: "#E0A3BD" }}>
              Our story
            </span>
            <h1 className="h1 serif">
              A word from <span className="it">our founder.</span>
            </h1>
            <p className="lead">How a layoff, a viral video and a dream became Booqly.</p>
          </div>
        </div>
      </div>

      <article className="story" style={{ marginTop: 88 }}>
        <p className="first">
          For as long as I could remember, I was the woman who kept a steady job. I believed that real security came from a conventional 9 to 5. I
          followed the rules, showed up every day, and worked hard. But deep down, I was tired. I was tired of working a job that had no purpose. I
          was making money but still feeling unfulfilled. I knew I had more in me. I just didn’t know how to unlock it yet.
        </p>
        <p>
          Then, a year ago, I was laid off from my job and found myself in one of the lowest places I had ever been. I was overwhelmed, unsure of
          what to do next, and questioning everything I thought I knew about success and stability.
        </p>
        <p>
          Losing my job forced me to cut back on the things that made me feel like myself. No more biweekly hair appointments, no more nails,
          lashes, waxes, or all the beauty services I had always loved. So I started doing my own hair at home to save money.
        </p>
        <p>
          One day, I recorded myself trying a new color and I posted it on TikTok. That video went viral. What started as a way to save money
          became the beginning of my wig influencer journey. I spent the next year creating content, learning the industry from a new perspective,
          and reconnecting with God.
        </p>
        <p className="turn">That’s when everything started to make sense.</p>
        <p>
          In the middle of what felt like a “loss”, God told me to think bigger. Then one night, he gave me a vision in a dream. Clear and specific.
          A beauty app. A platform that would serve people like me, the client who just wants to feel confident and cared for, and the beauty
          professionals who need real tools, real visibility, and real support to grow.
        </p>
      </article>

      <div className="wrap">
        <section className="born" aria-label="How Booqly was born">
          <div className="mesh" aria-hidden="true">
            <i />
            <i />
          </div>
          <div style={{ position: "relative" }}>
            <p className="big">That’s how Booqly was born.</p>
            <p>I didn’t just build a business. I found my purpose.</p>
            <p className="testimony">Maybe this isn’t just an app. It’s my testimony.</p>
            <span className="xo">xoxo</span>
            <span className="sign">Made by a Black woman who gets it.</span>
          </div>
        </section>
      </div>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <DownloadCta />
        </div>
      </section>

      <Footer />
    </SiteShell>
  );
}

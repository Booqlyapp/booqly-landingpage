"use client";

/* eslint-disable @next/next/no-img-element */
import Navbar from "@/components/navbar";
import Phone from "./phone";
import StoreButtons from "./store-buttons";
import { selectPlan, type PlanId } from "./sub-plans";

const CHECK = "m5 12 5 5 9-10";
const SERVICES = ["Hair styling", "Braids", "Nails", "Lashes", "Makeup", "Silk press", "Skincare", "Barbering"];

const AUDIENCE: { cls: string; num: string; title: string; text: string; plan: PlanId }[] = [
  { cls: "a1", num: "01", title: "For clients", text: "Find verified professionals near you and book with confidence.", plan: "clients" },
  { cls: "a2", num: "02", title: "For solo pros", text: "Grow your brand, build your portfolio and manage every booking in one app.", plan: "pros" },
  { cls: "a3", num: "03", title: "For suite owners", text: "Manage your team, track performance and run your space with structure.", plan: "suites" },
];

/** Top of the home page: navbar, headline, store buttons, hero art, service marquee and the 01/02/03 cards. */
export default function Hero() {
  return (
    <>
      <div className="hero">
        <div className="mesh" aria-hidden="true">
          <i />
          <i />
          <i />
          <div className="dots" />
        </div>
        <div className="wrap">
          <Navbar active="home" />

          <div className="hero-grid">
            <div>
              <span className="pill">
                <b>NEW</b>Tips now go straight to your pro
              </span>
              <h1 className="h1 serif">
                Beauty booking. <span className="it">Made simple.</span>
              </h1>
              <p className="lead">Your trusted beauty marketplace connecting clients with solo pros and salon suite owners.</p>
              <StoreButtons variant="light" />
              <div className="ticks">
                {["ID-verified pros", "Secure payments", "Two-way reviews"].map((t) => (
                  <span key={t}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={CHECK} />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-art" role="img" aria-label="A provider profile in the Booqly app over a photo of a salon">
              <div className="photo hp">
                <img src="/assets/meche-salon.jpg" alt="" />
              </div>
              <div className="badge-spin" aria-hidden="true">
                <svg className="ring" width="150" height="150" viewBox="0 0 150 150">
                  <defs>
                    <path id="circ" d="M75 75 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
                  </defs>
                  <circle cx="75" cy="75" r="74" fill="#0F1626" stroke="rgba(255,255,255,.2)" />
                  <text fontFamily="var(--font-outfit), Outfit, sans-serif" fontSize="13" fontWeight="600" letterSpacing="3.2" fill="#FFFFFF">
                    <textPath href="#circ">ID-VERIFIED PROS • SECURE BOOKING • </textPath>
                  </text>
                </svg>
                <span className="core">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </span>
              </div>
              <Phone className="hf" screen="ProviderProfileB.webp" alt="Booqly app: a beauty professional profile" eager />
              <div className="float f1">
                <span className="ic" style={{ background: "#E6EEF8", color: "#3D6698" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={CHECK} />
                  </svg>
                </span>
                <span>
                  <b>Appointment booked</b>
                  <small>Hair Styling · Fri 20 Nov, 5:00 PM</small>
                </span>
              </div>
              <div className="float f2">
                <span className="ic" style={{ background: "#FBE1EC", color: "#7A2752" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                  </svg>
                </span>
                <span>
                  <b>$36 tip sent</b>
                  <small>to Meche · thank you!</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="marquee" role="img" aria-label="Services: hair styling, braids, nails, lashes, makeup, silk press, skincare, barbering">
        <div className="track" aria-hidden="true">
          {[...SERVICES, ...SERVICES].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>

      {/* 01 / 02 / 03: each card scrolls to Pricing and opens its own plan tab */}
      <div className="wrap">
        <div className="aud">
          {AUDIENCE.map((a) => (
            <a key={a.num} className={`aud-card ${a.cls}`} href="#pricing" onClick={() => selectPlan(a.plan)}>
              <span className="num">{a.num}</span>
              <span className="go" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

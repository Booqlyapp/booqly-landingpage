"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Phone from "./phone";
import { ICONS } from "./professional-steps";

type AboutId = "client" | "pro" | "suite";

// Each tab shows its own phone screen next to the salon photo.
const TABS: { id: AboutId; title: string; text: string; icon: string; bg: string; fg: string; screen: string; alt: string }[] = [
  {
    id: "client",
    title: "For clients",
    text: "Verified reviews, ID-verified professionals and a smooth, secure booking experience. From your first visit to your forever stylist.",
    icon: ICONS.search,
    bg: "#E6EEF8",
    fg: "#3D6698",
    screen: "FindService.webp",
    alt: "Booqly app for clients: find the best service near you",
  },
  {
    id: "pro",
    title: "For solo beauty pros",
    text: "Another place to be seen beyond your own social media. Grow your brand, build your portfolio and review clients too.",
    icon: ICONS.scissors,
    bg: "#FBE1EC",
    fg: "#7A2752",
    screen: "CalendarReschedule.webp",
    alt: "Booqly app for solo beauty pros: your calendar of appointments",
  },
  {
    id: "suite",
    title: "For salon suite owners",
    text: "Manage your team, track performance, organize bookings and grow with purpose and structure.",
    icon: ICONS.chart,
    bg: "#E6EEF8",
    fg: "#3D6698",
    screen: "SuiteAnalytics.webp",
    alt: "Booqly app for salon suite owners: suite analytics and team performance",
  },
];

/** "Built for every side of the chair": three tabs, and the phone switches to match the selected tab. */
export default function About() {
  const [active, setActive] = useState<AboutId>("client");
  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <div className="about" id="founder">
      <div className="about-art">
        <div className="photo">
          <img src="/assets/meche-salon.jpg" alt="A Booqly salon" style={{ objectPosition: "40% 50%" }} loading="lazy" />
        </div>
        <Phone key={current.screen} className="md" screen={current.screen} alt={current.alt} />
      </div>

      <div>
        <span className="kicker">About Booqly</span>
        <h2 className="h2 serif">
          Built for every side{" "}
          <span className="it" style={{ color: "#3D6698" }}>
            of the chair.
          </span>
        </h2>
        <p className="lead">Booqly simplifies how clients discover professionals, and how beauty pros and suite owners manage and grow their businesses.</p>
        <div className="tabs" role="tablist" aria-label="Who Booqly is for">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)}>
              <span className="ic" style={{ background: t.bg, color: t.fg }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={t.icon} />
                </svg>
              </span>
              <span>
                <b>{t.title}</b>
                <span className="t">{t.text}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The dark quote banner shown after the Features/About section. */
export function TeamQuote() {
  return (
    <figure className="quote">
      <div className="mesh" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="wrap" style={{ position: "relative" }}>
        <span className="mark" aria-hidden="true">
          “
        </span>
        <p className="serif">
          Everything you see in Booqly comes from <em className="it">real experience.</em> Every feature has a purpose and every tool solves a problem.
        </p>
        <small>THE BOOQLY TEAM</small>
      </div>
    </figure>
  );
}

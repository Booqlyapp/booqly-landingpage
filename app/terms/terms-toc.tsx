"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  "Scope",
  "Eligibility",
  "Data Collection",
  "User Accounts",
  "Subscription & Payment",
  "Booking & Cancellations",
  "Communication & Reviews",
  "Referral System",
  "Platform Tools",
  "Content & IP",
  "Prohibited Activities",
  "Limitation of Liability",
  "Termination",
  "Business Transfers",
  "Aggregated Data",
  "Governing Law",
  "Modifications",
  "Contact",
];

/** Sticky "On this page" sidebar. Highlights the section being read while scrolling. */
export default function TermsToc() {
  const [active, setActive] = useState(1);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.id.slice(1)));
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    document.querySelectorAll<HTMLElement>('section.tsec[id^="t"]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <aside className="toc" aria-label="Sections">
      <h2>On this page</h2>
      {SECTIONS.map((label, i) => {
        const n = i + 1;
        return (
          <a key={n} href={`#t${n}`} onClick={() => setActive(n)} aria-current={active === n ? "true" : "false"}>
            <i>{n}</i>
            <span>{label}</span>
          </a>
        );
      })}
    </aside>
  );
}

"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, type NavPage } from "@/lib/site";

export default function Navbar({ active = "home" }: { active?: NavPage }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="nav" aria-label="Main">
        <Link className="brand" href="/" aria-label="Booqly home">
          <img src="/web/booqly-icon.png" alt="" />
          <span>Booqly</span>
        </Link>

        <div className="links">
          {NAV_LINKS.map((l) => {
            const on = l.page === active;
            return (
              <Link key={l.label} href={l.href} className={on ? "on" : undefined} aria-current={on ? "page" : undefined}>
                {l.label}
              </Link>
            );
          })}
        </div>

        <Link className="btn pink" href="/#download" style={{ height: 48 }}>
          Get the app
        </Link>

        <button
          className="menu-btn"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="sheet" onClick={() => setOpen(false)}>
          {NAV_LINKS.map((l) => (
            <Link key={l.label} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link className="btn primary" href="/#download">
            Get the app
          </Link>
        </div>
      )}
    </>
  );
}

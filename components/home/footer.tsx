/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { SITE } from "@/lib/site";
import StoreButtons from "./store-buttons";

const PRODUCT = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#download", label: "Download" },
];

const COMPANY = [
  { href: "/our-founder", label: "Our Founder" },
  { href: "/#contact", label: "Contact us" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy Policy" },
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Link className="brand" href="/" aria-label="Booqly home">
              <img src="/web/booqly-icon.png" alt="" />
              <span>Booqly</span>
            </Link>
            <p>Beauty booking. Made simple. The trusted marketplace for clients, solo pros and salon suite owners.</p>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              {PRODUCT.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Get the app</h4>
            <StoreButtons variant="light" />
          </div>
        </div>

        <div className="bigword" aria-hidden="true">
          Booqly.
        </div>

        <div className="foot-bot">
          <span>
            © {new Date().getFullYear()} Booqly. <em>“With God all things are possible.” — Matthew 19:26</em>
          </span>
          <span className="social">
            <a href={SITE.instagramUrl} target="_blank" rel="noopener" aria-label="Booqly on Instagram">
              <img src="/assets/instagram.png" alt="" />
            </a>
            <a href={SITE.tiktokUrl} target="_blank" rel="noopener" aria-label="Booqly on TikTok" style={{ background: "#FFFFFF" }}>
              <img src="/assets/tiktok.png" alt="" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

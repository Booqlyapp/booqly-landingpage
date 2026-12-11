/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import Phone from "./phone";

const STAR = "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z";

function Icon({ children }: { children: ReactNode }) {
  return (
    <span className="ic">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
    </span>
  );
}

/**
 * Features section ("Why you'll love it" bento grid).
 * `children` is rendered after the grid inside the same section (the About block goes there).
 */
export default function WhyYouLoveIt({ children }: { children?: ReactNode }) {
  return (
    <section className="block" id="features">
      <div className="wrap">
        <div className="feat-head">
          <div>
            <span className="kicker">Features</span>
            <h2 className="h2 serif">
              Why you’ll{" "}
              <span className="it" style={{ color: "#3D6698" }}>
                love it.
              </span>
            </h2>
          </div>
          <p className="lead">Verified clients and pros, secure payments, and dual reviews you can trust.</p>
        </div>

        <div className="bento">
          <div className="tile t-review">
            <span className="stars" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d={STAR} />
                </svg>
              ))}
            </span>
            <Icon>
              <path d="M7 10h10M7 14h6" />
              <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l.9-4.6A8 8 0 1 1 21 12z" />
            </Icon>
            <h3 className="serif" style={{ fontSize: 34, letterSpacing: "-0.5px" }}>
              Dual review system
            </h3>
            <p>Clients review pros and pros review clients, so everyone stays accountable.</p>
            <Phone className="md" screen="ReviewsShowcase.webp" alt="Booqly app: reviews" />
          </div>

          <div className="tile t-id">
            <Icon>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="9" cy="11" r="2" />
              <path d="M6 16c.6-1.3 1.7-2 3-2s2.4.7 3 2M14 10h4M14 13h3" />
            </Icon>
            <h3>Verified IDs, licenses &amp; documents</h3>
            <p>Every pro is checked before they can take bookings.</p>
          </div>

          <div className="tile t-pay">
            <Icon>
              <rect x="2" y="5" width="20" height="14" rx="3" />
              <path d="M2 10h20M6 15h4" />
            </Icon>
            <h3>Secure booking &amp; payments</h3>
            <div className="chips">
              {["Apple Pay", "Google Pay", "Debit card", "Mastercard", "Cash"].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>

          <div className="tile t-reels">
            <div>
              <Icon>
                <rect x="5" y="2" width="14" height="20" rx="3" />
                <path d="m10 9 5 3-5 3z" />
              </Icon>
              <h3>Reels-style beauty feed</h3>
              <p>Discover looks and the pros behind them, one swipe at a time.</p>
            </div>
            <div className="reels" aria-hidden="true">
              {["venue-1.jpg", "venue-2.jpg", "venue-3.jpg"].map((f) => (
                <div key={f}>
                  <img src={`/assets/${f}`} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          <div className="tile t-chat">
            <Icon>
              <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l.9-4.6A8 8 0 1 1 21 12z" />
              <rect x="8" y="9" width="8" height="6" rx="1" />
            </Icon>
            <h3>Built-in chat &amp; photo sharing</h3>
            <p>Share inspiration and confirm details before the appointment.</p>
          </div>

          <a className="tile t-cta" href="#download">
            <b>See it on your phone</b>
            <span>
              Download the app
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>

          <div className="tile t-grow">
            <Icon>
              <path d="M3 20h18M6 16v-5M11 16V7M16 16v-8M21 4l-5 4-5-3-6 4" />
            </Icon>
            <span>
              <h3>Growth tools for pros &amp; suites</h3>
              <p>Everything you need to grow, in one place.</p>
            </span>
            <div className="chips">
              {["Booking analytics", "Tips & earnings", "Promotions", "Referral codes", "Team performance"].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}

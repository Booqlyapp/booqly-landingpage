"use client";

import { useState } from "react";
import Phone from "./phone";
import { ICONS, PROFESSIONAL_HEADING, PROFESSIONAL_STEPS, type Step } from "./professional-steps";

// "How it works" steps for clients. The professional steps live in ./professional-steps.tsx.
export const CLIENT_HEADING = {
  titleStart: "Book in",
  sub: "Find verified professionals near you and book with confidence.",
};

export const CLIENT_STEPS: Step[] = [
  {
    title: "Pick a salon",
    text: "Find trusted solo beauty pros and salons near you in just a tap.",
    icon: ICONS.salon,
    screen: "FindService.webp",
    alt: "Booqly app: find a salon near you",
  },
  {
    title: "Choose a service",
    text: "Select from hair, nails, skincare and more.",
    icon: ICONS.scissors,
    screen: "ProviderProfileB.webp",
    alt: "Booqly app: a beauty professional profile",
  },
  {
    title: "Select a time",
    text: "Book the time that fits your schedule perfectly.",
    icon: ICONS.clock,
    screen: "ClientBookingDetails.webp",
    alt: "Booqly app: booking details, pending confirmation",
  },
  {
    title: "Pay securely",
    text: "Make hassle-free payments right inside the app.",
    icon: ICONS.card,
    screen: "BookAppointmentPayment.webp",
    alt: "Booqly app: secure payment",
  },
  {
    title: "Share your review",
    text: "Rate your experience and help others discover the best services.",
    icon: ICONS.star,
    screen: "LeaveReviewPopup.webp",
    alt: "Booqly app: leave a review",
  },
];

type Audience = "clients" | "pros";

const SEGMENTS: { id: Audience; label: string }[] = [
  { id: "clients", label: "For clients" },
  { id: "pros", label: "For professionals" },
];

/** "How it works" section: For clients / For professionals toggle, 5 steps and a phone showing the selected step. */
export default function BookingSteps() {
  const [aud, setAud] = useState<Audience>("clients");
  const [step, setStep] = useState(0);

  const isClients = aud === "clients";
  const steps = isClients ? CLIENT_STEPS : PROFESSIONAL_STEPS;
  const heading = isClients ? CLIENT_HEADING : PROFESSIONAL_HEADING;
  const current = steps[step];

  return (
    <section className="how-wrap" id="how">
      <div className="wrap">
        <div className="how-head">
          <div>
            <span className="kicker" style={{ color: "#7A2752" }}>
              How it works
            </span>
            <h2 className="h2 serif">
              {heading.titleStart}{" "}
              <span className="it" style={{ color: "#7A2752" }}>
                five steps.
              </span>
            </h2>
            <p className="lead" style={{ maxWidth: 560 }}>
              {heading.sub}
            </p>
          </div>
          <div className="seg" role="tablist" aria-label="Who are you?">
            {SEGMENTS.map((s) => {
              const on = aud === s.id;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setAud(s.id);
                    setStep(0);
                  }}
                  style={on ? { background: "#0F1626", color: "#FFFFFF", fontWeight: 600 } : { background: "transparent", color: "#4A5468", fontWeight: 500 }}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="how">
          <div className="how-art">
            <Phone key={current.screen} screen={current.screen} alt={current.alt} />
            <span className="how-cap" aria-live="polite">
              Step {step + 1} · {current.title}
            </span>
          </div>

          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <button type="button" className="step" aria-pressed={i === step} onClick={() => setStep(i)}>
                  <span className="row">
                    <span className="n">0{i + 1}</span>
                    <span className="ic">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={s.icon} />
                      </svg>
                    </span>
                  </span>
                  <span className="st-t">{s.title}</span>
                  <span className="st-p">{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

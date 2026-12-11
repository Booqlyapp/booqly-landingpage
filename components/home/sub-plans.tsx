"use client";

import { useEffect, useState, type ReactNode } from "react";

export type PlanId = "clients" | "pros" | "suites";

const PLAN_EVENT = "booqly:select-plan";
const PLAN_IDS: PlanId[] = ["clients", "pros", "suites"];

/**
 * Opens a pricing tab from anywhere on the page (used by the 01/02/03 cards in the hero).
 * Also works from other pages: link to "/#pricing-clients", "/#pricing-pros" or "/#pricing-suites".
 */
export function selectPlan(plan: PlanId) {
  window.dispatchEvent(new CustomEvent<PlanId>(PLAN_EVENT, { detail: plan }));
}

const TABS: { id: PlanId; label: string }[] = [
  { id: "clients", label: "Clients" },
  { id: "pros", label: "Solo pros" },
  { id: "suites", label: "Suite owners" },
];

const COPY: Record<PlanId, { word: string; lead: string }> = {
  clients: { word: "everyone.", lead: "Book your favorite beauty services in seconds. Start free with a referral, or go Premium to book any pro." },
  pros: { word: "professionals.", lead: "Manage clients, bookings and payments with ease, all in one app. Save up to 20% by paying yearly." },
  suites: { word: "suite owners.", lead: "Run your whole team in one place. Your first month is free, and every suite includes all Premium features plus team tools." },
};

type Feature = string | { text: string; note: string };
type Plan = { name: string; price: string; per?: string; save: string; popular?: boolean; features: Feature[]; cta: string };

const CLIENT_PLANS: Plan[] = [
  {
    name: "Referral Plan",
    price: "Free",
    save: "For clients invited by their provider",
    features: [
      { text: "Book verified providers", note: "Limited · referred providers only" },
      { text: "Internal chat", note: "Limited · referred providers only" },
    ],
    cta: "Get started free",
  },
  {
    name: "Premium",
    price: "$4.99",
    per: "/ month",
    save: "Book any pro on Booqly",
    popular: true,
    features: ["Unlimited bookings", "Verified provider reviews", "Internal chat", "Favorite service providers", "Personalized portfolio", "Discover any provider"],
    cta: "Go Premium",
  },
];

const PRO_PLANS: Plan[] = [
  {
    name: "Basic",
    price: "$14.99",
    per: "/ month",
    save: "Save up to 20% billed yearly",
    features: ["Verified business profile", "Booking calendar", "Internal client chat", "Unlimited promotions & deals"],
    cta: "Start with Basic",
  },
  {
    name: "Pro",
    price: "$29.99",
    per: "/ month",
    save: "Save up to 20% billed yearly",
    popular: true,
    features: ["Everything in Basic", "Reply to client reviews", "Basic booking analytics", "Custom referral codes", { text: "Limited priority search ranking", note: "2 ads a month" }],
    cta: "Start with Pro",
  },
  {
    name: "Premium",
    price: "$49.99",
    per: "/ month",
    save: "Save up to 20% billed yearly",
    features: ["Everything in Pro", "Advanced booking analytics", "Beta tool access", { text: "Limited priority search ranking", note: "4 ads a month" }],
    cta: "Start with Premium",
  },
];

const SUITES = [
  { id: "starter", name: "Starter Suite", team: "1–3", price: "$49.99" },
  { id: "growing", name: "Growing Suite", team: "4–7", price: "$74.99" },
  { id: "pro", name: "Pro Suite", team: "8–12", price: "$99.99" },
  { id: "elite", name: "Elite Suite", team: "13–20", price: "$149.99" },
];

const SUITE_FEATURES: { cat: string; items: string[] }[] = [
  { cat: "Premium plan inclusion", items: ["Includes all Premium Solo Pro features, plus exclusive team tools"] },
  { cat: "Team member management", items: ["Add or remove team members"] },
  { cat: "Verification requirements", items: ["Each team member must complete verification (ID or license)"] },
  { cat: "Team member access", items: ["Personal calendar", "Internal chat", "Booking management tools"] },
  { cat: "Suite owner controls", items: ["Edit business profile", "Manage subscription tier", "Set suite-wide pricing and policies"] },
  { cat: "Team oversight tools", items: ["Assign roles and services", "Monitor staff earnings", "View suite-wide calendar", "Track occupancy"] },
];

function Tick() {
  return (
    <i>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m5 12 5 5 9-10" />
      </svg>
    </i>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div className={plan.popular ? "plan pro" : "plan"}>
      <h3>
        {plan.name} {plan.popular && <span className="tag">Most popular</span>}
      </h3>
      <div className="price">
        <b>{plan.price}</b>
        {plan.per && <span>{plan.per}</span>}
      </div>
      <div className="save">{plan.save}</div>
      <ul>
        {plan.features.map((f) =>
          typeof f === "string" ? (
            <li key={f}>
              <Tick />
              {f}
            </li>
          ) : (
            <li key={f.text + f.note}>
              <Tick />
              <span>
                {f.text}
                <small>{f.note}</small>
              </span>
            </li>
          )
        )}
      </ul>
      <a className={plan.popular ? "btn pink" : "btn ghost"} href="#download">
        {plan.cta}
      </a>
    </div>
  );
}

/**
 * Pricing section (Clients / Solo pros / Suite owners tabs).
 * `children` is rendered after the plans, inside the same section (the download banner goes there).
 */
export default function SubPlans({ children }: { children?: ReactNode }) {
  const [plan, setPlan] = useState<PlanId>("pros");
  const [suite, setSuite] = useState("starter");

  useEffect(() => {
    const onSelect = (e: Event) => setPlan((e as CustomEvent<PlanId>).detail);
    window.addEventListener(PLAN_EVENT, onSelect);

    // Deep links: /#pricing-clients, /#pricing-pros, /#pricing-suites
    const applyHash = () => {
      const fromHash = window.location.hash.replace("#pricing-", "") as PlanId;
      if (PLAN_IDS.includes(fromHash)) {
        setPlan(fromHash);
        document.getElementById("pricing")?.scrollIntoView();
      }
    };
    const frame = requestAnimationFrame(applyHash);
    window.addEventListener("hashchange", applyHash);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(PLAN_EVENT, onSelect);
      window.removeEventListener("hashchange", applyHash);
    };
  }, []);

  const idx = PLAN_IDS.indexOf(plan);
  const copy = COPY[plan];
  const suiteName = (SUITES.find((s) => s.id === suite) ?? SUITES[0]).name;

  return (
    <section className="block" id="pricing">
      <div className="wrap">
        <div className="feat-head">
          <div>
            <span className="kicker">Pricing</span>
            <h2 className="h2 serif">
              Plans for{" "}
              <span className="it" style={{ color: "#3D6698" }}>
                {copy.word}
              </span>
            </h2>
          </div>
          <p className="lead">{copy.lead}</p>
        </div>

        <div className="plan-tabs" role="tablist" aria-label="Choose who the plans are for">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={plan === t.id} onClick={() => setPlan(t.id)} className="pt">
              {t.label}
            </button>
          ))}
          <span
            className="pt-ink"
            aria-hidden="true"
            style={{ width: "calc((100% - 20px) / 3)", transform: `translateX(calc(${idx} * (100% + 4px)))` }}
          />
        </div>

        <div className="plan-viewport">
          <div className="plan-track" style={{ transform: `translateX(-${idx * 33.3333}%)` }}>
            <div className="plan-panel" aria-hidden={idx !== 0}>
              <div className="plans two">
                {CLIENT_PLANS.map((p) => (
                  <PlanCard key={p.name} plan={p} />
                ))}
              </div>
            </div>

            <div className="plan-panel" aria-hidden={idx !== 1}>
              <div className="plans">
                {PRO_PLANS.map((p) => (
                  <PlanCard key={p.name} plan={p} />
                ))}
              </div>
            </div>

            <div className="plan-panel" aria-hidden={idx !== 2}>
              <div className="suite">
                <div className="suite-list">
                  <span className="trial">1 month free trial</span>
                  <h3 className="serif">Pick your suite size</h3>
                  <p>Includes all Premium plan features plus team tools.</p>
                  <div role="radiogroup" aria-label="Suite package" className="suite-rows">
                    {SUITES.map((s) => (
                      <button key={s.id} type="button" role="radio" aria-checked={suite === s.id} onClick={() => setSuite(s.id)} className="srow">
                        <span className="sdot" aria-hidden="true" />
                        <span className="sname">
                          {s.name}
                          <small>{s.team} team members</small>
                        </span>
                        <span className="sprice">
                          {s.price}
                          <small>/ mo</small>
                        </span>
                      </button>
                    ))}
                  </div>
                  <a className="btn pink" href="#download" style={{ width: "100%" }}>
                    Start free trial · {suiteName}
                  </a>
                </div>
                <div className="suite-feats">
                  <div className="sf-head">
                    <span>What every suite gets</span>
                  </div>
                  {SUITE_FEATURES.map((f) => (
                    <div key={f.cat} className="sf-row">
                      <span className="sf-cat">{f.cat}</span>
                      <span className="sf-det">
                        {f.items.map((it) => (
                          <span key={it}>{it}</span>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}

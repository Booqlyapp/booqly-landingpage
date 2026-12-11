"use client";

import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.booqlyapp.com";

function ErrIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v5M12 16h.01" />
    </svg>
  );
}

/**
 * Contact section. Posts to the existing backend contact API
 * (`POST {API}/contact/send`) so behavior matches the live website.
 * If sending fails, the visitor's email app opens with the message filled in instead.
 */
export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [msg, setMsg] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: real people leave this empty
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState({ name: "", email: "" });
  const [errorMsg, setErrorMsg] = useState("");

  const emailOk = EMAIL_RE.test(email.trim());
  const nameBad = tried && !name.trim();
  const emailBad = tried && !emailOk;
  const msgBad = tried && msg.trim().length < 10;
  const sending = status === "sending";
  const errStyle = (bad: boolean) => (bad ? { borderColor: "#A3294F" } : undefined);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || !emailOk || msg.trim().length < 10) {
      setTried(true);
      return;
    }

    // Honeypot filled → pretend success without calling the API
    if (website.trim()) {
      setSentTo({ name: name.trim(), email: email.trim() });
      setStatus("sent");
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || "(no subject)",
      message: msg.trim(),
    };

    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch(`${API_URL}/contact/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.status) {
        setSentTo({ name: payload.name, email: payload.email });
        setStatus("sent");
        return;
      }
      throw new Error(data.message || `HTTP ${res.status}`);
    } catch (err) {
      const body = `${payload.message}\n\n${payload.name} (${payload.email})`;
      window.location.href = `mailto:${SITE.supportEmail}?subject=${encodeURIComponent("Booqly website: " + payload.subject)}&body=${encodeURIComponent(body)}`;
      setErrorMsg(err instanceof Error ? err.message : "Unable to send message.");
      setStatus("error");
    }
  }

  function reset() {
    setName("");
    setEmail("");
    setSubject("");
    setMsg("");
    setTried(false);
    setErrorMsg("");
    setStatus("idle");
  }

  const firstName = sentTo.name.split(" ")[0];

  return (
    <section className="block" id="contact">
      <div className="wrap">
        <div className="contact">
          <div>
            <span className="kicker">Contact</span>
            <h2 className="h2 serif">
              Let’s{" "}
              <span className="it" style={{ color: "#7A2752" }}>
                talk.
              </span>
            </h2>
            <p className="lead">Questions, feedback or partnership requests? Send us a message and we’ll get back to you.</p>
            <div className="info">
              <a href={`mailto:${SITE.supportEmail}`}>
                <span className="ic">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <span>
                  <small>Email</small>
                  {SITE.supportEmail}
                </span>
              </a>
              <div>
                <span className="ic">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>
                  <small>Address</small>
                  {SITE.address[0]}
                  <br />
                  {SITE.address[1]}, {SITE.address[2]}
                </span>
              </div>
            </div>
          </div>

          <div className="form">
            {status !== "sent" ? (
              <form noValidate onSubmit={onSubmit} aria-label="Contact form">
                <div className="row2">
                  <div className="field">
                    <label htmlFor="cf-name">Name</label>
                    <input
                      id="cf-name"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      aria-invalid={nameBad}
                      aria-describedby="cf-name-err"
                      style={errStyle(nameBad)}
                    />
                    {nameBad && (
                      <span className="err" id="cf-name-err">
                        <ErrIcon />
                        Enter your name
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="cf-email">Email</label>
                    <input
                      id="cf-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={emailBad}
                      aria-describedby="cf-email-err"
                      style={errStyle(emailBad)}
                    />
                    {emailBad && (
                      <span className="err" id="cf-email-err">
                        <ErrIcon />
                        Enter a valid email, like name@example.com
                      </span>
                    )}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="cf-subject">Subject</label>
                  <input id="cf-subject" placeholder="What is it about?" value={subject} onChange={(e) => setSubject(e.target.value)} />
                </div>

                <div className="field">
                  <label htmlFor="cf-msg">Message</label>
                  <textarea
                    id="cf-msg"
                    maxLength={1000}
                    placeholder="Write your message"
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    aria-invalid={msgBad}
                    aria-describedby="cf-msg-err"
                    style={errStyle(msgBad)}
                  />
                  {msgBad && (
                    <span className="err" id="cf-msg-err">
                      <ErrIcon />
                      Write at least 10 characters
                    </span>
                  )}
                </div>

                {/* Honeypot field, hidden from people; bots that fill it are ignored */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                />

                <button
                  className="btn primary"
                  type="submit"
                  aria-disabled={sending}
                  style={{ width: "100%", height: 58, marginTop: 4, ...(sending ? { opacity: 0.75, cursor: "progress" } : {}) }}
                >
                  {sending ? "Sending…" : status === "error" ? "Couldn’t send. Try again" : "Send message"}
                </button>
                {status === "error" && errorMsg ? (
                  <p style={{ margin: "10px 0 0", fontSize: 13, color: "#A3294F", textAlign: "center" }}>{errorMsg}</p>
                ) : null}
                <p style={{ margin: "14px 0 0", fontSize: 14, color: "#4A5468", textAlign: "center" }}>We usually reply within 1–3 business days.</p>
              </form>
            ) : (
              <div className="sent" role="status">
                <span className="ic">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </span>
                <h3 className="serif">Message sent</h3>
                <p>
                  Thanks{firstName ? `, ${firstName}` : ""}. We’ll reply to {sentTo.email} within 1–3 business days.
                </p>
                <button className="btn ghost" type="button" onClick={reset} style={{ marginTop: 24 }}>
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

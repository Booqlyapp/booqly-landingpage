import type { Metadata } from "next";
import { headers } from "next/headers";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join Booqly · Referral",
  description: "Open this referral invite in the Booqly app.",
  robots: { index: false, follow: false },
};

function sanitizeRef(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  return (value || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 12);
}

function openAppHref(ref: string, userAgent: string): string {
  const refEnc = encodeURIComponent(ref);
  const ua = userAgent.toLowerCase();
  if (ua.includes("android")) {
    const fallback = encodeURIComponent(SITE.playStoreUrl);
    return `intent://join?ref=${refEnc}#Intent;scheme=booqly;package=com.booqlyapp;S.browser_fallback_url=${fallback};end`;
  }
  return `booqly://join?ref=${refEnc}`;
}

export default async function JoinReferralPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string | string[] }>;
}) {
  const params = await searchParams;
  const ref = sanitizeRef(params.ref);
  const ua = (await headers()).get("user-agent") || "";
  const href = ref ? openAppHref(ref, ua) : SITE.playStoreUrl;

  return (
    <main
      style={{
        minHeight: "100vh",
        margin: 0,
        background: "#F3F4F6",
        color: "#111827",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#fff",
          borderRadius: 16,
          padding: 28,
          textAlign: "center",
          boxShadow: "0 1px 3px rgba(0,0,0,.08)",
        }}
      >
        <h1 style={{ fontSize: 22, margin: "0 0 10px" }}>Referral invite</h1>
        {ref ? (
          <p style={{ color: "#6B7280", fontSize: 14, lineHeight: 1.5, margin: "0 0 20px" }}>
            Open Booqly to continue with code{" "}
            <span style={{ fontWeight: 700, letterSpacing: "0.06em", color: "#1A2332" }}>
              {ref}
            </span>
            .
          </p>
        ) : (
          <p style={{ color: "#6B7280", fontSize: 14, lineHeight: 1.5, margin: "0 0 20px" }}>
            This referral link is missing a code.
          </p>
        )}
        <a
          href={href}
          style={{
            display: "inline-block",
            background: "#759CC9",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 700,
            padding: "12px 18px",
            borderRadius: 10,
          }}
        >
          Open in Booqly
        </a>
      </div>
    </main>
  );
}

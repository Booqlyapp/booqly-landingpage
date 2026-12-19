import { NextResponse } from "next/server";

const reservedSubdomains = new Set([
  "www",
  "api",
  "admin",
  "app",
  "mail",
  "staging",
  "dev",
  "booqlyapp",
]);

const appLinkPaths = [
  "/join",
  "/join/*",
  "/appointments/*",
  "/promo",
  "/promo/*",
  "/reel/*",
  "/r/*",
];

// Wildcard Universal Links (applinks:*.booqlyapp.com) read this apex file.
// Profile QR URLs are https://{slug}.booqlyapp.com, so "/" must be listed here.
const profileLinkPaths = ["/", "/book", "/book/*"];

function hostName(hostHeader: string | null): string {
  return (hostHeader || "").split(":")[0].toLowerCase();
}

function isMarketplaceHost(host: string): boolean {
  const parts = host.split(".");
  if (parts.length < 3 || host.startsWith("www.")) return false;
  return !reservedSubdomains.has(parts[0]);
}

function isApexHost(host: string): boolean {
  return host === "booqlyapp.com";
}

export function GET(request: Request) {
  const host = hostName(request.headers.get("host"));
  const paths = isMarketplaceHost(host)
    ? [...profileLinkPaths, ...appLinkPaths]
    : isApexHost(host)
      ? [...appLinkPaths, ...profileLinkPaths]
      : appLinkPaths;

  const aasa = {
    applinks: {
      apps: [],
      details: [
        {
          appID: "544JD2S36A.com.booqlyapp.ios",
          paths,
        },
      ],
    },
  };

  return NextResponse.json(aasa, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=300",
    },
  });
}

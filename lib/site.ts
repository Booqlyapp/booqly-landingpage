// Booqly website: links and contact details used across the site.
// Change a link here and it updates everywhere (navbar, hero, download section, footer).

export const SITE = {
  name: "Booqly",
  supportEmail: "support@booqlyapp.com",
  address: ["2086 Jodeco Road #1009", "McDonough, GA 30253", "United States"],
  // TODO: paste the App Store link here once the iOS app is live.
  appStoreUrl: "#app-store",
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.booqlyapp&pcampaignid=web_share",
  instagramUrl: "https://www.instagram.com/booqly.app/",
  tiktokUrl: "https://www.tiktok.com/@booqly.app?_r=1&_t=ZT-9C5pg7Rnf0Y",
} as const;

export type NavPage = "home" | "founder" | "terms" | "privacy" | "pricing" | "contact";

export const NAV_LINKS: { href: string; label: string; page?: NavPage }[] = [
  { href: "/", label: "Home", page: "home" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/our-founder", label: "Our Founder", page: "founder" },
  { href: "/terms", label: "Terms", page: "terms" },
  { href: "/#contact", label: "Contact" },
];

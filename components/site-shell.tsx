import type { ReactNode } from "react";
import { Outfit, Playfair_Display } from "next/font/google";
import "@/app/styles/booqly.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

/**
 * Wraps every Booqly marketing page (home, our story, terms).
 * Loads the fonts and the shared stylesheet. All styles are scoped under `.site`,
 * so the rest of the app (booking pages, subdomains) is not affected.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={`cq ${outfit.variable} ${playfair.variable}`}>
      <div className="site">{children}</div>
    </div>
  );
}

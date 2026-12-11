/* eslint-disable @next/next/no-img-element */
import { SITE } from "@/lib/site";

type Variant = "light" | "dark";

/**
 * App Store + Google Play buttons.
 * light: white App Store + glass Google Play (hero, footer)
 * dark:  both dark (download section)
 */
export default function StoreButtons({ variant = "light" }: { variant?: Variant }) {
  const apple = variant === "dark" ? "store dark" : "store";
  const play = variant === "dark" ? "store dark" : "store glass";
  const appStoreLive = SITE.appStoreUrl.startsWith("http");

  return (
    <div className="stores">
      <a
        className={apple}
        href={SITE.appStoreUrl}
        aria-label="Download on the App Store"
        {...(appStoreLive ? { target: "_blank", rel: "noopener" } : {})}
      >
        <img className="sl apple" src="/web/apple-logo.png" alt="" width={22} height={26} />
        <span>
          <small>Download on the</small>
          <b>App Store</b>
        </span>
      </a>
      <a className={play} href={SITE.playStoreUrl} target="_blank" rel="noopener" aria-label="Get it on Google Play">
        <img className="sl" src="/web/google-play-logo.png" alt="" width={22} height={26} />
        <span>
          <small>Get it on</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}

/* eslint-disable @next/next/no-img-element */
import StoreButtons from "./store-buttons";

/** "Download the app today." banner (home page and Our Founder page). */
export default function DownloadCta() {
  return (
    <div className="cta" id="download">
      <div className="cta-copy">
        <h2 className="h2 serif">
          Download the app <span className="it">today.</span>
        </h2>
        <p>Available for Android, iOS and iPadOS. Free trials and paid plans available.</p>
        <StoreButtons variant="dark" />
      </div>
      <div className="cta-art" aria-hidden="true">
        <div className="phone md cb">
          <div className="scr">
            <img src="/web/onboarding-beauty.jpg" alt="" className="shot" loading="lazy" />
          </div>
        </div>
        <div className="phone md cf">
          <div className="scr">
            <img src="/web/onboarding-schedule.jpg" alt="" className="shot" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  );
}

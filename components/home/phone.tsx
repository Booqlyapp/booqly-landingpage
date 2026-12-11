/* eslint-disable @next/next/no-img-element */

type PhoneProps = {
  /** File name inside /public/screens, e.g. "FindService.webp" */
  screen: string;
  alt: string;
  /** Extra classes from the stylesheet: "md", "hf", ... */
  className?: string;
  eager?: boolean;
};

/** A phone frame showing one app screenshot (390 × 844). */
export default function Phone({ screen, alt, className, eager }: PhoneProps) {
  return (
    <div className={className ? `phone ${className}` : "phone"}>
      <div className="scr">
        <div className="scale">
          <img
            className="screen"
            src={`/screens/${screen}`}
            width={390}
            height={844}
            alt={alt}
            decoding="async"
            loading={eager ? "eager" : "lazy"}
          />
        </div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";

/** Eyebrow + H2 (+ optional lead on the right). Reveals on scroll. */
export default function SectionHead({ eyebrow, title, lead, className }) {
  return (
    <div className={cn("sec-h", className)}>
      <div>
        <span className="eyebrow rv">{eyebrow}</span>
        <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>
          {title}
        </h2>
      </div>
      {lead && (
        <p className="lead rv" style={{ "--d": "0.16s" }}>
          {lead}
        </p>
      )}
    </div>
  );
}

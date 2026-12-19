import Link from "next/link";

const STEPS = [
  { key: "search", label: "Choose bus" },
  { key: "seats", label: "Select seats" },
  { key: "checkout", label: "Passenger & pay" },
  { key: "ticket", label: "E-ticket" },
] as const;

export type BookingStep = (typeof STEPS)[number]["key"];

export default function BookingSteps({
  current,
  backHref,
  backLabel,
}: {
  current: BookingStep;
  backHref?: string;
  backLabel?: string;
}) {
  const currentIndex = STEPS.findIndex((s) => s.key === current);

  return (
    <div className="booking-top">
      {backHref && backLabel ? (
        <Link className="back-link" href={backHref}>
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M13 8H3M7 4 3 8l4 4" />
          </svg>
          <span>{backLabel}</span>
        </Link>
      ) : (
        <span />
      )}
      <ol className="step-rail" aria-label="Booking progress">
        {STEPS.map((step, i) => {
          const state = i < currentIndex ? "is-done" : i === currentIndex ? "is-current" : "";
          return (
            <li key={step.key} className={state} aria-current={i === currentIndex ? "step" : undefined}>
              <span className="step-dot">{i < currentIndex ? "✓" : i + 1}</span>
              <span className="step-label">{step.label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

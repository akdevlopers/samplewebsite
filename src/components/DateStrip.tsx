"use client";

import { dateOptions, useNow } from "@/lib/store";

type Props = {
  value: string;
  onChange: (ymd: string) => void;
};

/** Ten days from today as selectable chips. Renders empty until the clock is known, to avoid hydration mismatch. */
export default function DateStrip({ value, onChange }: Props) {
  const now = useNow();
  if (now === null) return <div className="date-strip" aria-hidden="true" />;

  const options = dateOptions(new Date(now));
  return (
    <div className="date-strip" role="radiogroup" aria-label="Journey date">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            className={`date-chip ${active ? "is-active" : ""}`}
            onClick={() => onChange(opt.value)}
          >
            <strong>{opt.label}</strong>
            <span>{opt.sub}</span>
          </button>
        );
      })}
    </div>
  );
}

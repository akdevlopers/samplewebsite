import type { ReactNode } from "react";
import { FEATURES, TOTAL_SEATS } from "@/data/event";
import { BUSES, operators, popularRoutes } from "@/data/buses";

// One icon per entry in FEATURES, in the same order.
const ICONS: ReactNode[] = [
  // Live seat map
  <><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></>,
  // Boarding point
  <><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" /><circle cx="12" cy="10.5" r="2.3" /></>,
  // Instant e-ticket
  <><path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z" /><path d="M14 6v12" strokeDasharray="2 2.5" /></>,
  // Easy refunds
  <><path d="M4 12a8 8 0 1 0 2.6-5.9" /><path d="M4 5v4.500h4.5" /></>,
  // Seat hold
  <><circle cx="12" cy="12" r="8" /><path d="M12 7.500V12l3 2" /></>,
  // Track any booking
  <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
];

export default function WhyChoose() {
  const stats = [
    { value: popularRoutes().length, label: "Routes" },
    { value: operators().length, label: "Operators" },
    { value: BUSES.length, label: "Buses listed" },
    { value: TOTAL_SEATS, label: "Seats per bus" },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Why book with us</p>
          <h2>Built for a smooth booking</h2>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <article key={f.title} className="feature">
              <span className="feature-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {ICONS[i % ICONS.length]}
                </svg>
              </span>
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </article>
          ))}
        </div>

        <dl className="stats-strip" aria-label="RouteRide in numbers">
          {stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { BUSES, operators, popularRoutes } from "@/data/buses";
import { HOLD_MINUTES, TOTAL_SEATS } from "@/data/event";

const PREVIEW_ROWS = [
  ["free", "sel", "free", "sold"],
  ["sold", "free", "sel", "free"],
  ["free", "free", "sold", "free"],
];

export default function WhyChoose() {
  const stats = [
    { value: popularRoutes().length, label: "Intercity corridors" },
    { value: operators().length, label: "Vetted operators" },
    { value: BUSES.length, label: "Daily departures" },
    { value: TOTAL_SEATS, label: "Seats per coach" },
  ];

  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-row-head">
          <div>
            <p className="eyebrow">Platform experience</p>
            <h2>Designed for effortless travel</h2>
          </div>
          <p className="head-note">Every detail—from live seat inventory to instant refunds—engineered around speed and clarity.</p>
        </div>

        <div className="bento-grid">
          {/* Featured visual card 1: Live Seat Map */}
          <article className="bento-card bento-wide">
            <div className="bento-copy">
              <span className="bento-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="6" height="6" rx="1.5" />
                  <rect x="14" y="4" width="6" height="6" rx="1.5" />
                  <rect x="4" y="14" width="6" height="6" rx="1.5" />
                  <rect x="14" y="14" width="6" height="6" rx="1.5" />
                </svg>
              </span>
              <h3>Interactive live seat map</h3>
              <p>Inspect real-time 2+2 cabin layouts before paying. Sold seats are locked immediately, and chosen seats are held exclusively for {HOLD_MINUTES} minutes.</p>
            </div>
            <div className="bento-visual" aria-hidden="true">
              <div className="mini-coach">
                <div className="mini-coach-top">
                  <span>Upper / Front</span>
                  <span className="mini-badge">2 Selected</span>
                </div>
                <div className="mini-seats">
                  {PREVIEW_ROWS.map((row, rIdx) => (
                    <div key={rIdx} className="mini-seat-row">
                      <span className={`mini-s ${row[0]}`} />
                      <span className={`mini-s ${row[1]}`} />
                      <span className="mini-aisle" />
                      <span className={`mini-s ${row[2]}`} />
                      <span className={`mini-s ${row[3]}`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Standard bento cards */}
          <article className="bento-card">
            <span className="bento-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
                <circle cx="12" cy="10.5" r="2.3" />
              </svg>
            </span>
            <h3>Exact pickup points</h3>
            <p>Select your nearest boarding and dropping stop with computed departure offsets shown up front.</p>
          </article>

          <article className="bento-card">
            <span className="bento-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12a8 8 0 1 0 2.6-5.9" />
                <path d="M4 5v4.5h4.5" />
              </svg>
            </span>
            <h3>Automated refund tiers</h3>
            <p>Cancel online anytime with instant preview: 80% refund 12h+ prior, 50% between 2–12h before departure.</p>
          </article>

          <article className="bento-card bento-wide bento-dark">
            <div className="bento-copy">
              <span className="bento-icon is-dark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z" />
                  <path d="M14 6v12" strokeDasharray="2 2.5" />
                </svg>
              </span>
              <h3>Instant printable e-ticket</h3>
              <p>Generated on screen the moment checkout finishes—complete with barcode stub, boarding stop, and one-tap ID copy.</p>
            </div>
            <div className="bento-visual" aria-hidden="true">
              <div className="mini-ticket">
                <div className="mini-ticket-head">
                  <span className="mono">RR-84K29Q</span>
                  <span className="mini-ok">Confirmed</span>
                </div>
                <div className="mini-ticket-route">
                  <strong>HYD</strong>
                  <i />
                  <strong>BLR</strong>
                </div>
                <div className="mini-ticket-foot">
                  <span>Seat 4B · Window</span>
                  <strong>&#8377;1,199</strong>
                </div>
              </div>
            </div>
          </article>
        </div>

        <dl className="metrics-strip" aria-label="RouteRide catalog snapshot">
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

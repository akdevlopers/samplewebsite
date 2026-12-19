import Link from "next/link";
import { BUSES, durationLabel, popularRoutes } from "@/data/buses";

const CITY_CODES: Record<string, string> = {
  Hyderabad: "HYD",
  Bengaluru: "BLR",
  Chennai: "MAA",
  Mumbai: "BOM",
  Pune: "PNQ",
  Goa: "GOI",
  Delhi: "DEL",
  Jaipur: "JAI",
};

export default function PopularRoutes() {
  const routes = popularRoutes().map((r) => {
    const buses = BUSES.filter((b) => b.from === r.from && b.to === r.to);
    return {
      ...r,
      fare: Math.min(...buses.map((b) => b.fare)),
      duration: Math.min(...buses.map((b) => b.durationMinutes)),
      hasSleeper: buses.some((b) => b.kind === "AC Sleeper"),
    };
  });

  return (
    <section className="section" id="routes">
      <div className="container">
        <div className="section-row-head">
          <div>
            <p className="eyebrow">Popular corridors</p>
            <h2>Direct routes across major cities</h2>
          </div>
          <Link className="text-cta" href="/search">
            <span>View all {BUSES.length} coaches</span>
            <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>

        <div className="corridor-grid">
          {routes.map((r) => (
            <Link
              key={`${r.from}-${r.to}`}
              className="corridor-card"
              href={`/search?from=${encodeURIComponent(r.from)}&to=${encodeURIComponent(r.to)}`}
            >
              <div className="corridor-top">
                <div className="corridor-city">
                  <span className="city-code">{CITY_CODES[r.from] ?? r.from.slice(0, 3).toUpperCase()}</span>
                  <span className="city-name">{r.from}</span>
                </div>

                <div className="corridor-line" aria-hidden="true">
                  <span className="corridor-dur">{durationLabel(r.duration)}</span>
                  <div className="corridor-track">
                    <i />
                    <span />
                    <i />
                  </div>
                </div>

                <div className="corridor-city is-right">
                  <span className="city-code">{CITY_CODES[r.to] ?? r.to.slice(0, 3).toUpperCase()}</span>
                  <span className="city-name">{r.to}</span>
                </div>
              </div>

              <div className="corridor-bottom">
                <div className="corridor-meta">
                  <span>{r.count} daily buses</span>
                  {r.hasSleeper ? <span className="meta-pill">AC Sleeper</span> : null}
                </div>
                <div className="corridor-price">
                  <small>from</small>
                  <strong>&#8377;{r.fare.toLocaleString("en-IN")}</strong>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

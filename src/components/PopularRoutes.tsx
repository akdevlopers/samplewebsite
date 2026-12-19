import Link from "next/link";
import { BUSES, durationLabel, popularRoutes } from "@/data/buses";

export default function PopularRoutes() {
  const routes = popularRoutes().map((r) => {
    const buses = BUSES.filter((b) => b.from === r.from && b.to === r.to);
    return {
      ...r,
      fare: Math.min(...buses.map((b) => b.fare)),
      duration: Math.min(...buses.map((b) => b.durationMinutes)),
    };
  });

  return (
    <section className="section" id="routes">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Popular routes</p>
          <h2>Top bus routes</h2>
          <p className="muted">Tap a route to see every bus that runs on it.</p>
        </div>
        <div className="route-grid">
          {routes.map((r) => (
            <Link
              key={`${r.from}-${r.to}`}
              className="route-card"
              href={`/search?from=${encodeURIComponent(r.from)}&to=${encodeURIComponent(r.to)}`}
            >
              <span className="route-main">
                <span className="route-cities">
                  {r.from} <i aria-hidden="true">&rarr;</i> {r.to}
                </span>
                <small className="muted">
                  {r.count} buses · from {durationLabel(r.duration)}
                </small>
              </span>
              <span className="route-fare">
                <small className="muted">Starts at</small>
                <strong>&#8377;{r.fare.toLocaleString("en-IN")}</strong>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

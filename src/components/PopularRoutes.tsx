import Link from "next/link";
import { popularRoutes } from "@/data/buses";

export default function PopularRoutes() {
  const routes = popularRoutes();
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
              <span className="route-cities">
                {r.from} <i aria-hidden="true">&rarr;</i> {r.to}
              </span>
              <small className="muted">{r.count} buses listed</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

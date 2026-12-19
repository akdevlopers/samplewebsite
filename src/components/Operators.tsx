import Link from "next/link";
import { BUSES, operators } from "@/data/buses";

export default function Operators() {
  const list = operators().map((op) => {
    const fleet = BUSES.filter((b) => b.operator === op.name);
    const avgRating = fleet.reduce((sum, b) => sum + b.rating, 0) / fleet.length;
    const kinds = Array.from(new Set(fleet.map((b) => b.kind)));
    return { ...op, avgRating, kinds };
  });

  return (
    <section className="section section-muted" id="operators">
      <div className="container">
        <div className="section-row-head">
          <div>
            <p className="eyebrow">Fleet partners</p>
            <h2>Travel with rated operators</h2>
          </div>
          <p className="head-note">Filter directly by operator to compare their departure times, ratings, and cabin styles.</p>
        </div>

        <div className="partner-grid">
          {list.map((op) => (
            <Link
              key={op.name}
              className="partner-card"
              href={`/search?operator=${encodeURIComponent(op.name)}`}
            >
              <div className="partner-top">
                <span className="partner-monogram" aria-hidden="true">
                  {op.name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
                </span>
                <span className="partner-rating">
                  <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true">
                    <path d="M10 1.8l2.5 5.1 5.6.8-4.1 3.9 1 5.6L10 14.6l-5 2.6 1-5.6-4.1-3.9 5.6-.8L10 1.8z" />
                  </svg>
                  {op.avgRating.toFixed(1)}
                </span>
              </div>
              <h3>{op.name}</h3>
              <p className="partner-kinds">{op.kinds.join(" · ")}</p>
              <div className="partner-foot">
                <span>{op.count} departures</span>
                <span className="partner-arrow">View fleet &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

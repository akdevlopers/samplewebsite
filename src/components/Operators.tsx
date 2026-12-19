import Link from "next/link";
import { operators } from "@/data/buses";

export default function Operators() {
  return (
    <section className="section section-soft" id="operators">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Operators</p>
          <h2>Travel with trusted partners</h2>
          <p className="muted">Pick an operator to see all of their buses.</p>
        </div>
        <div className="operator-grid">
          {operators().map((op) => (
            <Link
              key={op.name}
              className="operator-card"
              href={`/search?operator=${encodeURIComponent(op.name)}`}
            >
              <strong>{op.name}</strong>
              <span className="muted small">{op.count} buses listed</span>
              <span className="operator-link">View buses &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

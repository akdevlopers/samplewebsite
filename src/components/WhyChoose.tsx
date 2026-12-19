import { FEATURES, TOTAL_SEATS } from "@/data/event";
import { BUSES, operators, popularRoutes } from "@/data/buses";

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
          {FEATURES.map((f) => (
            <article key={f.title} className="feature">
              <span className="feature-mark" aria-hidden="true" />
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </article>
          ))}
        </div>

        <dl className="stats-strip" aria-label="Demo figures">
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="fine">Figures are from this sample site.</p>
      </div>
    </section>
  );
}

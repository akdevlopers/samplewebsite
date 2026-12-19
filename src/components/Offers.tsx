import { OFFERS } from "@/data/event";

export default function Offers() {
  return (
    <section className="section section-soft" id="offers">
      <div className="container">
        <div className="offers-head">
          <div>
            <p className="eyebrow">Offers</p>
            <h2>Bus booking discount offers</h2>
          </div>
        </div>

        <div className="offer-scroller" role="list" aria-label="Offers">
          {OFFERS.map((offer, i) => (
            <article
              key={offer.title}
              role="listitem"
              className={`offer-tile ${i % 2 === 0 ? "tile-red" : "tile-light"}`}
            >
              <span className="offer-kicker">{offer.title}</span>
              <h3>{offer.text}</h3>
              {offer.code ? <span className="offer-code">Code: {offer.code}</span> : null}
            </article>
          ))}
        </div>

        <div className="app-banner">
          <div>
            <h3>Get the RouteRide app</h3>
            <p className="muted">Book, track and manage tickets on the go. Sample banner, not a live download.</p>
          </div>
          <button type="button" className="btn btn-outline" disabled>Coming soon</button>
        </div>
      </div>
    </section>
  );
}

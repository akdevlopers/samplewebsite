import Link from "next/link";

export default function TrainsPage() {
  return (
    <main>
      <section className="hero-banner hero-banner-train">
        <div className="container hero-banner-copy">
          <p className="hero-pill">Train tickets · Coming soon</p>
          <h1>Train Ticket Booking</h1>
          <p className="hero-lead">
            Train booking is not live in this sample yet. Buses are available now.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-white" href="/#search">Search buses</Link>
          </div>
        </div>
      </section>

      <section className="search-wrap">
        <div className="container">
          <div className="search-panel static-panel" aria-label="Train search (coming soon)">
            <div className="search-bar">
              <div className="bar-field is-disabled">
                <span className="bar-label">From</span>
                <span className="bar-value">Select station</span>
              </div>
              <div className="bar-field is-disabled">
                <span className="bar-label">To</span>
                <span className="bar-value">Select station</span>
              </div>
              <div className="bar-field is-disabled bar-date">
                <span className="bar-label">Date of journey</span>
                <span className="bar-value">Not available</span>
              </div>
              <button type="button" className="bar-search" disabled>
                Search trains
              </button>
            </div>
            <p className="muted small static-note">
              Train search is coming soon. <Link href="/#search">Search buses instead</Link>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

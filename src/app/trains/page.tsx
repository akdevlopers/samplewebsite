import Link from "next/link";

export default function TrainsPage() {
  return (
    <main>
      <section className="sub-hero">
        <div className="container">
          <p className="hero-badge">
            <span className="hero-badge-dot is-amber" aria-hidden="true" />
            Rail booking · Launching soon
          </p>
          <h1>Intercity train tickets</h1>
          <p className="hero-lead">
            Rail booking is on our roadmap. Coach bookings across 6 major corridors are live right now.
          </p>
          <div className="hero-cta">
            <Link className="btn btn-primary btn-lg" href="/search">Browse live coaches</Link>
            <Link className="btn btn-glass btn-lg" href="/">Back to home</Link>
          </div>
        </div>
      </section>

      <section className="search-dock-wrap is-compact">
        <div className="container">
          <div className="search-dock is-disabled-dock" aria-label="Train search coming soon">
            <div className="search-grid is-rail">
              <div className="dock-field is-disabled">
                <span className="dock-label">From station</span>
                <span className="dock-placeholder">Select station</span>
              </div>
              <div className="dock-field is-disabled">
                <span className="dock-label">To station</span>
                <span className="dock-placeholder">Select station</span>
              </div>
              <div className="dock-field is-disabled dock-date">
                <span className="dock-label">Journey date</span>
                <span className="dock-placeholder">Coming soon</span>
              </div>
              <button type="button" className="dock-submit" disabled>
                Search trains
              </button>
            </div>
            <p className="dock-note">
              Train search is not available yet. <Link href="/search">Search live buses instead &rarr;</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

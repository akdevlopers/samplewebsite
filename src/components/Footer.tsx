import Link from "next/link";
import { SITE } from "@/data/event";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand" href="/">
            <span className="brand-mark" aria-hidden="true">R</span>
            <span>RouteRide</span>
          </Link>
          <p className="muted">Search buses, choose your seat and get your e-ticket in minutes.</p>
        </div>
        <div>
          <h4>Important links</h4>
          <Link href="/#offers">Offers</Link>
          <Link href="/#operators">Operators</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/#faq">Cancellation policy</Link>
        </div>
        <div>
          <h4>Quick links</h4>
          <Link href="/#search">Bus tickets</Link>
          <Link href="/#routes">Popular routes</Link>
          <Link href="/tickets">Track ticket</Link>
        </div>
        <div>
          <h4>Help</h4>
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          <span className="muted">Support: {SITE.supportLine}</span>
        </div>
      </div>
      <p className="copy container">&copy; {SITE.year} {SITE.name}. All rights reserved. Demo project: no real bookings or payments are made.</p>
    </footer>
  );
}

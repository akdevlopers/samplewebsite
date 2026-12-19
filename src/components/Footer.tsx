import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { SITE } from "@/data/event";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <BrandMark />
            <span>{SITE.name}</span>
          </Link>
          <p>
            Modern intercity bus booking across India. Compare rated coaches, select your exact seat on a live map, and travel with an instant e-ticket.
          </p>
          <span className="footer-pill">Interactive demo · No real payments processed</span>
        </div>
        <div>
          <h4>Routes &amp; booking</h4>
          <Link href="/search">Browse all buses</Link>
          <Link href="/#routes">Popular routes</Link>
          <Link href="/#operators">Operators</Link>
          <Link href="/trains">Trains (coming soon)</Link>
        </div>
        <div>
          <h4>Travellers</h4>
          <Link href="/#offers">Offers &amp; coupons</Link>
          <Link href="/tickets">Track ticket</Link>
          <Link href="/#faq">Help &amp; FAQ</Link>
          <Link href="/#faq">Cancellation policy</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
          <span className="footer-meta">{SITE.supportLine}</span>
          <span className="footer-meta">Instant on-screen support &amp; e-tickets</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; {SITE.year} {SITE.name}. All rights reserved.</span>
        <span>Built with Next.js · Sample booking experience</span>
      </div>
    </footer>
  );
}

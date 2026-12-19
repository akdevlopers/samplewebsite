import Link from "next/link";
import { BUSES, popularRoutes } from "@/data/buses";

const CITY_CODES: Record<string, string> = {
  Hyderabad: "HYD",
  Bengaluru: "BLR",
  Chennai: "MAA",
  Mumbai: "BOM",
  Pune: "PNQ",
  Goa: "GOI",
  Delhi: "DEL",
  Jaipur: "JAI",
};

const HIGHLIGHTS = [
  "Live 2+2 seat map",
  "10-min seat hold",
  "Instant e-ticket",
  "80% early cancel refund",
];

/** Smooth infinite auto-scrolling corridor & feature ticker. Pauses on hover. */
export default function RouteMarquee() {
  const routes = popularRoutes().map((r) => {
    const buses = BUSES.filter((b) => b.from === r.from && b.to === r.to);
    const minFare = Math.min(...buses.map((b) => b.fare));
    return {
      key: `${r.from}-${r.to}`,
      label: `${CITY_CODES[r.from] ?? r.from} → ${CITY_CODES[r.to] ?? r.to}`,
      meta: `from ₹${minFare.toLocaleString("en-IN")}`,
      href: `/search?from=${encodeURIComponent(r.from)}&to=${encodeURIComponent(r.to)}`,
    };
  });

  const renderGroup = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {routes.map((item) => (
        <Link
          key={`${hidden ? "b" : "a"}-${item.key}`}
          href={item.href}
          className="marquee-chip"
          tabIndex={hidden ? -1 : undefined}
        >
          <span className="marquee-dot" aria-hidden="true" />
          <strong className="mono">{item.label}</strong>
          <span className="marquee-price">{item.meta}</span>
        </Link>
      ))}
      {HIGHLIGHTS.map((text) => (
        <span key={`${hidden ? "b" : "a"}-${text}`} className="marquee-perk">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8.5 6.5 12 13 4.5" />
          </svg>
          {text}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-bar" aria-label="Live routes and highlights">
      <div className="marquee-track">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import BrandMark from "@/components/BrandMark";

const LINKS = [
  { href: "/#routes", label: "Routes" },
  { href: "/#offers", label: "Offers" },
  { href: "/#experience", label: "Features" },
  { href: "/#operators", label: "Operators" },
  { href: "/#faq", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isHome = pathname === "/";

  return (
    <header className={`navbar ${isHome ? "navbar-hero" : "navbar-solid"}`}>
      <div className="container navbar-inner">
        <Link className="brand" href="/" onClick={close}>
          <BrandMark />
          <span className="brand-name">RouteRide</span>
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.label}
            </Link>
          ))}
          <Link className="nav-mobile-only" href="/tickets" onClick={close}>
            Track ticket
          </Link>
        </nav>

        <div className="navbar-actions">
          <Link className="nav-ghost" href="/tickets" onClick={close}>
            Track ticket
          </Link>
          <Link className="btn btn-primary btn-sm nav-cta" href={isHome ? "/#search" : "/search"} onClick={close}>
            Book a seat
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

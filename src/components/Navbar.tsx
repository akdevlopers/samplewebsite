"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/#search", label: "Buses" },
  { href: "/#offers", label: "Offers" },
  { href: "/#operators", label: "Operators" },
  { href: "/tickets", label: "Track ticket" },
  { href: "/#faq", label: "Need help" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link className="brand" href="/" onClick={close}>
          <span className="brand-mark" aria-hidden="true">R</span>
          <span>RouteRide</span>
        </Link>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={close}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="navbar-actions">
          <Link className="btn btn-red btn-sm" href="/#search">
            Search buses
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

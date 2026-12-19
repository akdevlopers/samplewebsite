"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getBus } from "@/data/buses";
import { KEYS, isValidEmail, parseBookings, rupees, useStoredText } from "@/lib/store";

export default function TicketLookupPage() {
  const bookings = parseBookings(useStoredText(KEYS.bookings));
  const [bookingId, setBookingId] = useState("");
  const [email, setEmail] = useState("");
  const [searched, setSearched] = useState<{ id: string; email: string } | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearched({ id: bookingId.trim().toUpperCase(), email: email.trim().toLowerCase() });
  };

  const results =
    searched && isValidEmail(searched.email)
      ? bookings.filter((b) => b.id === searched.id && b.contact.email === searched.email)
      : [];

  return (
    <main className="section">
      <div className="container narrow">
        <div className="session-head">
          <p className="eyebrow">Track ticket</p>
          <h1>Find your booking</h1>
          <p className="muted">Enter the booking ID and the email you booked with.</p>
        </div>

        <form className="card lookup-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Booking ID</span>
            <input
              value={bookingId}
              placeholder="RR-XXXXXX"
              onChange={(e) => setBookingId(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <button type="submit" className="btn btn-red">Find booking</button>
        </form>

        {searched && !isValidEmail(searched.email) ? (
          <p className="muted">Enter a valid email address.</p>
        ) : null}
        {searched && isValidEmail(searched.email) && results.length === 0 ? (
          <p className="muted">No booking matches that ID and email on this device.</p>
        ) : null}

        {results.length > 0 ? (
          <ul className="result-list">
            {results.map((b) => {
              const bus = getBus(b.busId);
              return (
                <li key={b.id} className="result-item">
                  <div>
                    <strong className="mono">{b.id}</strong>
                    <p className="muted small">
                      {bus ? `${bus.from} to ${bus.to} · ${bus.operator}` : "Bus no longer listed"} · {b.seats.length} seat(s) · {rupees(b.total)} · {b.status}
                    </p>
                  </div>
                  <Link className="btn btn-outline btn-sm" href={`/ticket?id=${encodeURIComponent(b.id)}`}>
                    View ticket
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </main>
  );
}

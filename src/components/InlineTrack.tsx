"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { KEYS, isValidEmail, parseBookings, useStoredText } from "@/lib/store";

export default function InlineTrack() {
  const router = useRouter();
  const bookings = parseBookings(useStoredText(KEYS.bookings));
  const [bookingId, setBookingId] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanId = bookingId.trim().toUpperCase();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanId) {
      setMessage("Enter your booking ID (for example RR-84K29Q).");
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setMessage("Enter the email address used during booking.");
      return;
    }
    const found = bookings.find((b) => b.id === cleanId && b.contact.email === cleanEmail);
    if (found) {
      setMessage("");
      router.push(`/ticket?id=${encodeURIComponent(found.id)}`);
    } else {
      setMessage("No matching booking found on this device. Check your ID and email.");
    }
  };

  return (
    <section className="section" id="track">
      <div className="container">
        <div className="track-shell">
          <div className="track-copy">
            <p className="eyebrow is-light">Manage booking</p>
            <h2>Already have a ticket?</h2>
            <p>
              Retrieve your e-ticket, verify boarding timings, print a clean copy, or preview your cancellation refund in seconds.
            </p>
            <Link className="track-alt-link" href="/tickets">
              Open full ticket lookup &rarr;
            </Link>
          </div>

          <form className="track-form" onSubmit={handleSubmit} noValidate>
            <div className="track-fields">
              <label>
                <span>Booking ID</span>
                <input
                  value={bookingId}
                  placeholder="RR-XXXXXX"
                  onChange={(e) => setBookingId(e.target.value)}
                  className="mono"
                />
              </label>
              <label>
                <span>Email address</span>
                <input
                  type="email"
                  value={email}
                  placeholder="you@example.com"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>
            <button type="submit" className="btn btn-primary btn-block">
              Retrieve e-ticket
            </button>
            {message ? <p className="track-msg" role="alert">{message}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}

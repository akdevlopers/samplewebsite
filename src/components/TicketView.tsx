"use client";

import Link from "next/link";
import { useState } from "react";
import BookingSteps from "@/components/BookingSteps";
import { SITE } from "@/data/event";
import { arrivalTime, durationLabel, getBus } from "@/data/buses";
import {
  KEYS,
  departureAt,
  parseBookings,
  refundPercent,
  rupees,
  useNow,
  useStoredText,
  writeStorage,
  formatJourneyDate,
} from "@/lib/store";

export default function TicketView({ id }: { id: string }) {
  const bookings = parseBookings(useStoredText(KEYS.bookings));
  const now = useNow();
  const [confirming, setConfirming] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const booking = bookings.find((b) => b.id === id.toUpperCase());
  const bus = booking ? getBus(booking.busId) : undefined;

  if (!booking || !bus) {
    return (
      <main className="section">
        <div className="container narrow">
          <h1>Ticket not found</h1>
          <p className="muted">
            Check the booking ID, or open this page on the device where you booked.
          </p>
          <Link className="btn btn-outline" href="/tickets">Track ticket</Link>
        </div>
      </main>
    );
  }

  const hoursBefore = now === null ? null : (departureAt(bus, booking.journeyDate).getTime() - now) / 3_600_000;
  const previewPct = hoursBefore === null ? null : refundPercent(hoursBefore);
  const previewRefund = previewPct === null ? null : Math.round((booking.total * previewPct) / 100);

  const cancel = () => {
    const hours = hoursBefore ?? 0;
    const refund = Math.round((booking.total * refundPercent(hours)) / 100);
    const updated = parseBookings(localStorage.getItem(KEYS.bookings)).map((b) =>
      b.id === booking.id
        ? { ...b, status: "cancelled" as const, refund, cancelledAt: new Date().toISOString() }
        : b
    );
    writeStorage(KEYS.bookings, updated);
    setConfirming(false);
  };

  const isCancelled = booking.status === "cancelled";

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(booking.id);
    } catch {
      // Clipboard may be blocked; still acknowledge click.
    }
    setCopiedId(true);
    window.setTimeout(() => setCopiedId(false), 1800);
  };

  return (
    <main className="section">
      <div className="container narrow">
        <div className="no-print">
          <BookingSteps current="ticket" backHref="/tickets" backLabel="Track another ticket" />
        </div>
        <div className="ticket-view">
          <div className="ticket-main">
            <div className="ticket-head">
              <span className="badge badge-red">{booking.seats.length} seat{booking.seats.length > 1 ? "s" : ""}</span>
              <span className={`badge ${isCancelled ? "badge-grey" : "badge-black"}`}>
                {isCancelled ? "Cancelled" : "Confirmed"}
              </span>
            </div>
            <h1 className="ticket-title">{bus.from} to {bus.to}</h1>
            <p className="muted">{bus.operator} · {bus.kind}</p>
            <dl className="detail-grid">
              <div><dt>Journey date</dt><dd>{formatJourneyDate(booking.journeyDate)}</dd></div>
              <div><dt>Departs</dt><dd>{bus.departs}</dd></div>
              <div><dt>Boarding</dt><dd>{booking.boarding.name} · {booking.boarding.time}</dd></div>
              <div><dt>Dropping</dt><dd>{booking.dropping.name} · {booking.dropping.time}</dd></div>
              <div><dt>Duration</dt><dd>{durationLabel(bus.durationMinutes)} · arrives {arrivalTime(bus)}</dd></div>
              <div><dt>Contact</dt><dd>{SITE.supportLine}</dd></div>
            </dl>
            <div className="seat-chips">
              {booking.seats.map((seat, i) => (
                <span key={seat} className="seat-chip">
                  <strong>{seat}</strong> {booking.passengers[i]?.name} ({booking.passengers[i]?.age})
                </span>
              ))}
            </div>
          </div>

          <div className="ticket-stub">
            <span className="stub-label">Booking ID</span>
            <button type="button" className="stub-id stub-copy" onClick={copyId} title="Copy booking ID">
              {booking.id}
            </button>
            <span className="stub-hint no-print">{copiedId ? "Copied to clipboard" : "Tap ID to copy"}</span>
            <span className="stub-label">Paid</span>
            <strong className="stub-value">{rupees(booking.total)}</strong>
            <div className="barcode" aria-hidden="true" />
          </div>
        </div>

        {isCancelled ? (
          <p className="alert alert-ok" role="status">
            Cancelled. Refund of {rupees(booking.refund)} will go back to your original payment method.
          </p>
        ) : null}

        <div className="ticket-actions no-print">
          <button type="button" className="btn btn-outline" onClick={() => window.print()}>
            Print ticket
          </button>
          {!isCancelled && !confirming ? (
            <button type="button" className="btn btn-outline-red" onClick={() => setConfirming(true)}>
              Cancel booking
            </button>
          ) : null}
        </div>

        {confirming && !isCancelled ? (
          <div className="cancel-box" role="alertdialog" aria-label="Confirm cancellation">
            <h2 className="card-title">Cancel this booking?</h2>
            <p>
              {previewPct === null
                ? "Calculating your refund..."
                : previewPct === 0
                  ? "The bus leaves in less than 2 hours, so this booking is non-refundable."
                  : `You will get a ${previewPct}% refund: ${rupees(previewRefund ?? 0)} of ${rupees(booking.total)}.`}
            </p>
            <div className="ticket-actions no-print">
              <button type="button" className="btn btn-red" onClick={cancel}>
                Confirm cancellation
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setConfirming(false)}>
                Keep booking
              </button>
            </div>
          </div>
        ) : null}

        <details className="policy card no-print">
          <summary>Cancellation policy</summary>
          <ul className="list">
            <li>12 or more hours before departure: 80% refund.</li>
            <li>Between 2 and 12 hours before departure: 50% refund.</li>
            <li>Less than 2 hours before departure: no refund.</li>
          </ul>
        </details>
      </div>
    </main>
  );
}

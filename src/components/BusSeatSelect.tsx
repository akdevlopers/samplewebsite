"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SeatMap from "@/components/SeatMap";
import BookingSteps from "@/components/BookingSteps";
import { HOLD_MINUTES, MAX_SEATS } from "@/data/event";
import {
  arrivalTime,
  boardingPoints,
  droppingPoints,
  durationLabel,
  getBus,
} from "@/data/buses";
import {
  KEYS,
  formatJourneyDate,
  parseBookings,
  rupees,
  soldSeats,
  sortSeats,
  useStoredText,
  writeStorage,
  type Pending,
} from "@/lib/store";

/** Time at which the seat hold runs out. Called from a click handler, never during render. */
function holdExpiry(): number {
  return Date.now() + HOLD_MINUTES * 60_000;
}

export default function BusSeatSelect({ busId, date }: { busId: string; date: string }) {
  const router = useRouter();
  const bookings = parseBookings(useStoredText(KEYS.bookings));
  const [selected, setSelected] = useState<string[]>([]);
  const [boardingChoice, setBoardingChoice] = useState("");
  const [droppingChoice, setDroppingChoice] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const bus = getBus(busId);

  if (!bus) {
    return (
      <main className="section">
        <div className="container narrow">
          <h1>Bus not found</h1>
          <p className="muted">This bus may no longer run.</p>
          <Link className="btn btn-outline" href="/search">Search buses</Link>
        </div>
      </main>
    );
  }

  if (!date) {
    return (
      <main className="section">
        <div className="container narrow">
          <h1>Choose a journey date</h1>
          <p className="muted">Seats depend on the date you travel.</p>
          <Link className="btn btn-red" href={`/search?from=${encodeURIComponent(bus.from)}&to=${encodeURIComponent(bus.to)}`}>
            Pick a date
          </Link>
        </div>
      </main>
    );
  }

  const boarding = boardingPoints(bus);
  const dropping = droppingPoints(bus);
  const activeBoarding = boarding.find((p) => p.id === boardingChoice) ?? boarding[0];
  const activeDropping = dropping.find((p) => p.id === droppingChoice) ?? dropping[0];
  const sold = soldSeats(bus.id, date, bookings);
  const subtotal = selected.length * bus.fare;

  const toggle = (seat: string) => {
    if (sold.has(seat)) return;
    if (selected.includes(seat)) {
      setSelected(selected.filter((s) => s !== seat));
      setNotice("");
      return;
    }
    if (selected.length >= MAX_SEATS) {
      setNotice(`You can book up to ${MAX_SEATS} seats at a time.`);
      return;
    }
    setSelected(sortSeats([...selected, seat]));
    setNotice("");
  };

  const proceed = () => {
    if (selected.length === 0) {
      setError("Select at least one seat.");
      return;
    }
    if (!activeBoarding || !activeDropping) {
      setError("This bus has no boarding or dropping points set up.");
      return;
    }
    const pending: Pending = {
      busId: bus.id,
      journeyDate: date,
      seats: sortSeats(selected),
      boarding: { name: activeBoarding.name, time: activeBoarding.time },
      dropping: { name: activeDropping.name, time: activeDropping.time },
      heldUntil: holdExpiry(),
    };
    writeStorage(KEYS.pending, pending);
    router.push("/checkout");
  };

  return (
    <main className="section">
      <div className="container">
        <BookingSteps
          current="seats"
          backHref={`/search?from=${encodeURIComponent(bus.from)}&to=${encodeURIComponent(bus.to)}&date=${encodeURIComponent(date)}`}
          backLabel="Back to results"
        />
        <div className="session-head">
          <p className="eyebrow">{bus.departs} · {bus.kind} · {formatJourneyDate(date)}</p>
          <h1>{bus.from} to {bus.to}</h1>
          <p className="muted">
            {bus.operator} · {durationLabel(bus.durationMinutes)} · arrives {arrivalTime(bus)}
          </p>
        </div>

        <div className="seat-layout">
          <div>
            <section className="card" aria-label="Choose seats">
              <h2 className="card-title">Choose your seats</h2>
              <p className="muted small">Select up to {MAX_SEATS} seats. Greyed seats are already sold.</p>
              <SeatMap sold={sold} selected={selected} fare={bus.fare} onToggle={toggle} />
              {notice ? <p className="notice" role="status">{notice}</p> : null}
            </section>

            <section className="card stop-card" aria-label="Boarding and dropping points">
              <h2 className="card-title">Boarding point</h2>
              <div className="point-list" role="radiogroup" aria-label="Boarding point">
                {boarding.map((p) => (
                  <label key={p.id} className={`point-option ${activeBoarding?.id === p.id ? "is-active" : ""}`}>
                    <input
                      type="radio"
                      name="boarding"
                      value={p.id}
                      checked={activeBoarding?.id === p.id}
                      onChange={() => setBoardingChoice(p.id)}
                    />
                    <span>{p.name}</span>
                    <strong>{p.time}</strong>
                  </label>
                ))}
              </div>

              <h2 className="card-title">Dropping point</h2>
              <div className="point-list" role="radiogroup" aria-label="Dropping point">
                {dropping.map((p) => (
                  <label key={p.id} className={`point-option ${activeDropping?.id === p.id ? "is-active" : ""}`}>
                    <input
                      type="radio"
                      name="dropping"
                      value={p.id}
                      checked={activeDropping?.id === p.id}
                      onChange={() => setDroppingChoice(p.id)}
                    />
                    <span>{p.name}</span>
                    <strong>{p.time}</strong>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <aside className="summary-card" aria-label="Booking summary">
            <h2 className="card-title">Your selection</h2>
            {selected.length === 0 ? (
              <p className="muted">No seats selected yet.</p>
            ) : (
              <ul className="summary-list">
                {selected.map((seat) => (
                  <li key={seat} className="summary-row">
                    <span>Seat {seat}</span>
                    <strong>{rupees(bus.fare)}</strong>
                  </li>
                ))}
              </ul>
            )}
            <div className="summary-total">
              <span>Subtotal</span>
              <strong>{rupees(subtotal)}</strong>
            </div>
            <p className="muted small">Fees, discounts and insurance are applied at checkout.</p>
            <p className="form-error" role="alert">{error}</p>
            <button type="button" className="btn btn-red btn-block" disabled={selected.length === 0} onClick={proceed}>
              Continue to checkout
            </button>
            <p className="muted small">Seats are held for {HOLD_MINUTES} minutes once you continue.</p>
          </aside>
        </div>
      </div>
    </main>
  );
}

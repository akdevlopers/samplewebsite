"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import BookingSteps from "@/components/BookingSteps";
import { COUPONS, INSURANCE_PER_SEAT, PAYMENT_METHODS } from "@/data/event";
import { getBus, arrivalTime, durationLabel } from "@/data/buses";
import {
  KEYS,
  formatJourneyDate,
  isValidAge,
  makeBookingId,
  parseBookings,
  parsePending,
  priceBreakdown,
  rupees,
  soldSeats,
  useNow,
  useStoredText,
  validateContact,
  writeStorage,
  type Booking,
  type Contact,
  type ContactErrors,
  type Passenger,
} from "@/lib/store";

const EMPTY_CONTACT: Contact = { name: "", email: "", phone: "" };
const EMPTY_PASSENGER: Passenger = { name: "", age: "" };

export default function CheckoutPage() {
  const router = useRouter();
  const pending = parsePending(useStoredText(KEYS.pending));
  const now = useNow();

  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  const [people, setPeople] = useState<Passenger[]>([]);
  const [insurance, setInsurance] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState("");
  const [payment, setPayment] = useState<string>(PAYMENT_METHODS[0]);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState("");

  const bus = pending ? getBus(pending.busId) : undefined;

  if (!pending || !bus) {
    return (
      <main className="section">
        <div className="container narrow">
          <h1>Nothing to check out</h1>
          <p className="muted">Pick your seats first, then continue to checkout.</p>
          <Link className="btn btn-red" href="/search">Search buses</Link>
        </div>
      </main>
    );
  }

  const seats = pending.seats;
  const passengers = seats.map((_, i) => people[i] ?? EMPTY_PASSENGER);
  const price = priceBreakdown(seats.length, bus.fare, coupon, insurance);
  const remainingMs = now === null ? null : pending.heldUntil - now;
  const expired = remainingMs !== null && remainingMs <= 0;
  const urgent = remainingMs !== null && remainingMs < 2 * 60_000;

  const setPassenger = (index: number, patch: Partial<Passenger>) => {
    setPeople((prev) => {
      const next = seats.map((_, i) => prev[i] ?? EMPTY_PASSENGER);
      next[index] = { ...next[index], ...patch };
      return next;
    });
  };

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCoupon(null);
      setCouponMessage("");
      return;
    }
    if (Object.hasOwn(COUPONS, code)) {
      setCoupon(code);
      setCouponMessage(`Applied: ${COUPONS[code].label}`);
    } else {
      setCoupon(null);
      setCouponMessage("That code is not valid.");
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (expired) {
      setFormError("Your seat hold has expired. Please select your seats again.");
      return;
    }

    const found = validateContact(contact, passengers);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFormError("Please fix the highlighted fields.");
      return;
    }

    const current = parseBookings(localStorage.getItem(KEYS.bookings));
    const sold = soldSeats(bus.id, pending.journeyDate, current);
    if (seats.some((seat) => sold.has(seat))) {
      setFormError("Sorry, one of your seats was just taken. Please choose seats again.");
      return;
    }

    const booking: Booking = {
      id: makeBookingId(),
      busId: bus.id,
      journeyDate: pending.journeyDate,
      seats,
      passengers: passengers.map((p) => ({ name: p.name.trim(), age: p.age.trim() })),
      boarding: pending.boarding,
      dropping: pending.dropping,
      subtotal: price.subtotal,
      discount: price.discount,
      insurance: price.insurance,
      fee: price.fee,
      total: price.total,
      coupon,
      contact: {
        name: contact.name.trim(),
        email: contact.email.trim().toLowerCase(),
        phone: contact.phone.trim(),
      },
      paymentMethod: payment,
      status: "confirmed",
      refund: 0,
      createdAt: new Date().toISOString(),
      cancelledAt: null,
    };

    writeStorage(KEYS.bookings, [...current, booking]);
    writeStorage(KEYS.pending, null);
    router.push(`/ticket?id=${encodeURIComponent(booking.id)}`);
  };

  return (
    <main className="section">
      <div className="container">
        <BookingSteps
          current="checkout"
          backHref={`/buses/${encodeURIComponent(bus.id)}?date=${encodeURIComponent(pending.journeyDate)}`}
          backLabel="Change seats"
        />
        <div className="session-head">
          <p className="eyebrow">Checkout</p>
          <h1>Confirm your seats</h1>
          <p className="muted">
            {bus.from} to {bus.to} · {bus.operator} · {bus.departs} · {formatJourneyDate(pending.journeyDate)}
          </p>
        </div>

        <div className="checkout-grid">
          <form className="card" onSubmit={handleSubmit} noValidate>
            <div className={`timer ${urgent ? "is-urgent" : ""}`} role="timer" aria-live="off">
              <span>Seats held for</span>
              <strong>{formatRemaining(remainingMs)}</strong>
            </div>

            {expired ? (
              <p className="alert" role="alert">
                Your hold has expired. <Link href="/search">Select seats again</Link>.
              </p>
            ) : null}

            <h2 className="card-title">Lead booker</h2>
            <div className="form-grid">
              <Field label="Full name *" error={errors.name} className="span-2">
                <input
                  value={contact.name}
                  autoComplete="name"
                  onChange={(e) => setContact({ ...contact, name: e.target.value })}
                />
              </Field>
              <Field label="Email *" error={errors.email}>
                <input
                  type="email"
                  value={contact.email}
                  autoComplete="email"
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                />
              </Field>
              <Field label="Mobile (10 digits) *" error={errors.phone}>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={contact.phone}
                  autoComplete="tel"
                  onChange={(e) => setContact({ ...contact, phone: e.target.value.replace(/\D/g, "") })}
                />
              </Field>
            </div>

            <h2 className="card-title">Passengers</h2>
            <p className="muted small">Name and age for each seat, as shown on the passenger ID.</p>
            <div className="passenger-list">
              {seats.map((seat, i) => {
                const p = passengers[i];
                const badName = errors.passengers && p.name.trim().length < 2;
                const badAge = errors.passengers && p.name.trim().length >= 2 && !isValidAge(p.age);
                return (
                  <div key={seat} className="passenger-row">
                    <span className="seat-tag">Seat {seat}</span>
                    <label className={`field ${badName ? "is-invalid" : ""}`}>
                      <span>Name</span>
                      <input value={p.name} onChange={(e) => setPassenger(i, { name: e.target.value })} />
                    </label>
                    <label className={`field ${badAge ? "is-invalid" : ""}`}>
                      <span>Age</span>
                      <input
                        inputMode="numeric"
                        maxLength={3}
                        value={p.age}
                        onChange={(e) => setPassenger(i, { age: e.target.value.replace(/\D/g, "") })}
                      />
                    </label>
                  </div>
                );
              })}
            </div>
            {errors.passengers ? <p className="field-error">{errors.passengers}</p> : null}

            <h2 className="card-title">Add-ons</h2>
            <label className="check-row">
              <input type="checkbox" checked={insurance} onChange={(e) => setInsurance(e.target.checked)} />
              <span>Travel insurance, ₹{INSURANCE_PER_SEAT} per seat</span>
            </label>

            <h2 className="card-title">Payment</h2>
            <div className="pay-options" role="radiogroup" aria-label="Payment method">
              {PAYMENT_METHODS.map((method) => (
                <label key={method} className={`pay-option ${payment === method ? "is-active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={method}
                    checked={payment === method}
                    onChange={() => setPayment(method)}
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>
            <p className="fine">Demo only: no payment is taken.</p>

            <p className="form-error" role="alert">{formError}</p>
            <button type="submit" className="btn btn-red btn-block" disabled={expired}>
              Pay {rupees(price.total)} and get ticket
            </button>
          </form>

          <aside className="summary-card" aria-label="Order summary">
            <h2 className="card-title">Trip summary</h2>
            <dl className="trip-summary">
              <div><dt>Bus</dt><dd>{bus.operator} · {bus.kind}</dd></div>
              <div><dt>Boarding</dt><dd>{pending.boarding.name} · {pending.boarding.time}</dd></div>
              <div><dt>Dropping</dt><dd>{pending.dropping.name} · {pending.dropping.time}</dd></div>
              <div><dt>Duration</dt><dd>{durationLabel(bus.durationMinutes)} · arrives {arrivalTime(bus)}</dd></div>
            </dl>

            <ul className="summary-list">
              {seats.map((seat) => (
                <li key={seat} className="summary-row">
                  <span>Seat {seat}</span>
                  <strong>{rupees(bus.fare)}</strong>
                </li>
              ))}
            </ul>

            <div className="coupon-row">
              <input
                value={couponInput}
                placeholder="Coupon code"
                aria-label="Coupon code"
                onChange={(e) => setCouponInput(e.target.value)}
              />
              <button type="button" className="btn btn-outline btn-sm" onClick={applyCoupon}>
                Apply
              </button>
            </div>
            {couponMessage ? <p className="muted small">{couponMessage}</p> : null}

            <dl className="totals">
              <div><dt>Fare</dt><dd>{rupees(price.subtotal)}</dd></div>
              <div><dt>Discount</dt><dd>-{rupees(price.discount)}</dd></div>
              <div><dt>Convenience fee</dt><dd>{rupees(price.fee)}</dd></div>
              <div><dt>Insurance</dt><dd>{rupees(price.insurance)}</dd></div>
              <div className="totals-final"><dt>Total</dt><dd>{rupees(price.total)}</dd></div>
            </dl>
          </aside>
        </div>
      </div>
    </main>
  );
}

function formatRemaining(ms: number | null): string {
  if (ms === null) return "--:--";
  const total = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`field ${className ?? ""} ${error ? "is-invalid" : ""}`}>
      <span>{label}</span>
      {children}
      {error ? <small className="field-error">{error}</small> : null}
    </label>
  );
}

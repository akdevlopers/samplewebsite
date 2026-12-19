import { useEffect, useState, useSyncExternalStore } from "react";
import { COUPONS, FEE_RATE, INSURANCE_PER_SEAT, SEAT_COLS, SEAT_ROWS, TOTAL_SEATS } from "@/data/event";
import type { Bus } from "@/data/buses";

export const KEYS = {
  bookings: "rr_bookings_v1",
  pending: "rr_pending_v1",
} as const;

const CHANGE_EVENT = "rr:storage";

export type Contact = { name: string; email: string; phone: string };
export type Passenger = { name: string; age: string };
export type StopChoice = { name: string; time: string };

export type Booking = {
  id: string;
  busId: string;
  journeyDate: string; // YYYY-MM-DD
  seats: string[];
  passengers: Passenger[];
  boarding: StopChoice;
  dropping: StopChoice;
  subtotal: number;
  discount: number;
  insurance: number;
  fee: number;
  total: number;
  coupon: string | null;
  contact: Contact;
  paymentMethod: string;
  status: "confirmed" | "cancelled";
  refund: number;
  createdAt: string;
  cancelledAt: string | null;
};

export type Pending = {
  busId: string;
  journeyDate: string;
  seats: string[];
  boarding: StopChoice;
  dropping: StopChoice;
  heldUntil: number; // epoch ms
};

/* ---------- Storage ---------- */

function parseJSON<T>(raw: string | null, fallback: T): T {
  if (raw === null) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function parseBookings(raw: string | null): Booking[] {
  const list = parseJSON<unknown>(raw, []);
  return Array.isArray(list) ? (list as Booking[]) : [];
}

export function parsePending(raw: string | null): Pending | null {
  const value = parseJSON<Pending | null>(raw, null);
  return value && Array.isArray(value.seats) ? value : null;
}

export function writeStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage blocked or full: the demo just won't persist
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

/** Reads one localStorage value and re-renders when it changes. SSR-safe. */
export function useStoredText(key: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null
  );
}

/** Current time in ms, refreshed every second. null until mounted. */
export function useNow(): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/* ---------- Dates ---------- */

export function toYmd(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** The next `count` days from `now`, labelled Today and Tomorrow for the first two. */
export function dateOptions(now: Date, count = 10): { value: string; label: string; sub: string }[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const short = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    const weekday = d.toLocaleDateString("en-IN", { weekday: "short" });
    return {
      value: toYmd(d),
      label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : weekday,
      sub: short,
    };
  });
}

export function formatJourneyDate(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Departure as an absolute time (IST, +05:30). */
export function departureAt(bus: Bus, journeyDate: string): Date {
  return new Date(`${journeyDate}T${bus.departs}:00+05:30`);
}

/* ---------- Seats ---------- */

/** Seat ids are row + column, e.g. "3C". Sorted by row, then column. */
export function sortSeats(seats: string[]): string[] {
  return [...seats].sort(
    (a, b) =>
      Number(a.slice(0, -1)) - Number(b.slice(0, -1)) ||
      a.slice(-1).localeCompare(b.slice(-1))
  );
}

export function allSeatIds(): string[] {
  return SEAT_ROWS.flatMap((row) => SEAT_COLS.map((col) => `${row}${col}`));
}

/** Demo data: about 1 in 4 seats is already taken for each bus and date. Deterministic. */
export function seededSold(busId: string, journeyDate: string): Set<string> {
  const sold = new Set<string>();
  for (const seat of allSeatIds()) {
    const key = busId + journeyDate + seat;
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
    }
    if (hash % 4 === 0) sold.add(seat);
  }
  return sold;
}

/** Seats taken for a bus on a date: seeded demo seats plus confirmed bookings. */
export function soldSeats(busId: string, journeyDate: string, bookings: Booking[]): Set<string> {
  const sold = seededSold(busId, journeyDate);
  for (const b of bookings) {
    if (b.status === "confirmed" && b.busId === busId && b.journeyDate === journeyDate) {
      b.seats.forEach((seat) => sold.add(seat));
    }
  }
  return sold;
}

export function seatsLeft(busId: string, journeyDate: string, bookings: Booking[]): number {
  return TOTAL_SEATS - soldSeats(busId, journeyDate, bookings).size;
}

/* ---------- Pricing & refunds ---------- */

export function rupees(amount: number): string {
  return `\u20B9${amount.toLocaleString("en-IN")}`;
}

export function priceBreakdown(seatCount: number, fare: number, couponCode: string | null, insurance: boolean) {
  const subtotal = seatCount * fare;
  const coupon = couponCode && Object.hasOwn(COUPONS, couponCode) ? COUPONS[couponCode] : undefined;
  let discount = 0;
  if (coupon) {
    discount =
      coupon.type === "percent"
        ? Math.round((subtotal * coupon.value) / 100)
        : Math.min(coupon.value, subtotal);
  }
  const base = subtotal - discount;
  const fee = Math.round(base * FEE_RATE);
  const insuranceAmount = insurance ? seatCount * INSURANCE_PER_SEAT : 0;
  return { subtotal, discount, fee, insurance: insuranceAmount, total: base + fee + insuranceAmount };
}

/** Refund percentage from hours remaining before departure. */
export function refundPercent(hoursBefore: number): number {
  if (hoursBefore >= 12) return 80;
  if (hoursBefore >= 2) return 50;
  return 0;
}

/* ---------- Validation & IDs ---------- */

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "passengers", string>>;

export function validateContact(contact: Contact, passengers: Passenger[]): ContactErrors {
  const errors: ContactErrors = {};
  if (contact.name.trim().length < 2) errors.name = "Please enter the lead booker's name.";
  if (!isValidEmail(contact.email)) errors.email = "Enter a valid email address.";
  if (!/^[6-9]\d{9}$/.test(contact.phone.trim())) {
    errors.phone = "Enter a 10-digit mobile number starting with 6-9.";
  }
  if (passengers.some((p) => p.name.trim().length < 2)) {
    errors.passengers = "Enter a name for every seat.";
  } else if (passengers.some((p) => !isValidAge(p.age))) {
    errors.passengers = "Enter an age between 1 and 120 for every passenger.";
  }
  return errors;
}

export function isValidAge(value: string): boolean {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= 120;
}

export function makeBookingId(): string {
  return `RR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

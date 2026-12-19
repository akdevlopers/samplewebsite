export const SITE = {
  name: "RouteRide",
  tagline: "Book bus tickets in a few taps. Pick your seat, pay and travel.",
  supportLine: "1800 000 0000 (sample)",
  contactEmail: "hello@example.com",
  year: 2027,
} as const;

export const FEE_RATE = 0.02; // convenience fee on the discounted fare
export const INSURANCE_PER_SEAT = 25; // optional travel insurance, per seat
export const MAX_SEATS = 6; // seats per booking
export const HOLD_MINUTES = 10; // seats are held this long at checkout

// Seat layout used by every bus: 10 rows, 2 + 2 seats with an aisle between B and C.
export const SEAT_ROWS = Array.from({ length: 10 }, (_, i) => String(i + 1));
export const SEAT_COLS = ["A", "B", "C", "D"];
export const AISLE_AFTER_COL = "B";
export const TOTAL_SEATS = SEAT_ROWS.length * SEAT_COLS.length;

export const PAYMENT_METHODS = ["UPI", "Debit / credit card", "Net banking"] as const;

export const COUPONS: Record<string, { label: string; type: "percent" | "flat"; value: number }> = {
  ROUTE10: { label: "10% off", type: "percent", value: 10 },
  FIRST150: { label: "₹150 off", type: "flat", value: 150 },
};

export const OFFERS: { code: string | null; title: string; text: string }[] = [
  { code: "FIRST150", title: "First ride", text: "₹150 off your first booking of one or more seats." },
  { code: "ROUTE10", title: "Everyday travel", text: "10% off any booking. Apply it during checkout." },
  { code: null, title: "Group travel", text: "Travelling with six or more? Ask our team about group fares." },
  { code: null, title: "Student discount", text: "Show a valid student ID at boarding for eligible concessions." },
];

export const FEATURES = [
  { title: "Live seat map", text: "See which seats are free before you pay. Sold seats are greyed out." },
  { title: "Choose your boarding point", text: "Pick the stop nearest you, with its departure time shown." },
  { title: "Instant e-ticket", text: "Your ticket appears on screen straight away. Keep the booking ID handy." },
  { title: "Easy refunds", text: "Cancel from the ticket page and your refund is calculated for you." },
  { title: "Seat hold", text: "Seats you pick are held for ten minutes while you check out." },
  { title: "Track any booking", text: "Find a booking with its ID and email, then see the bus details." },
];

export const FAQS: { category: "General" | "Tickets" | "Payment" | "Cancellation"; q: string; a: string }[] = [
  {
    category: "General",
    q: "How do I book a bus?",
    a: "Choose the source, destination and journey date, pick a bus, select your seats and boarding point, then add passenger details and pay.",
  },
  {
    category: "General",
    q: "Can I book for someone else?",
    a: "Yes. Enter each passenger's name and age at checkout. The name on the ticket must match the passenger's ID.",
  },
  {
    category: "Tickets",
    q: "How do I get my ticket?",
    a: "Your e-ticket is shown on screen after payment. Keep the booking ID and show it at boarding. You can find any booking under Track ticket.",
  },
  {
    category: "Tickets",
    q: "What if my seat hold expires?",
    a: "Seats are held for ten minutes at checkout. If the timer runs out, go back to the bus and pick your seats again.",
  },
  {
    category: "Payment",
    q: "Which payment methods can I use?",
    a: "UPI, debit or credit cards and net banking. This is a sample site, so the payment step is simulated and no money moves.",
  },
  {
    category: "Payment",
    q: "Is travel insurance included?",
    a: "No. It is an optional add-on for ₹25 per seat, shown at checkout.",
  },
  {
    category: "Cancellation",
    q: "What is the cancellation policy?",
    a: "Cancel 12 or more hours before departure for an 80% refund. Between 2 and 12 hours you get 50%. Less than 2 hours before departure is non-refundable.",
  },
  {
    category: "Cancellation",
    q: "How do I cancel a booking?",
    a: "Open your ticket under Track ticket and choose Cancel booking. The refund amount is shown before you confirm.",
  },
];

export const TRIP_WINDOWS = ["Morning", "Afternoon", "Evening", "Night"] as const;
export type TripWindow = (typeof TRIP_WINDOWS)[number];

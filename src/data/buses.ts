export type BusKind = "AC Seater" | "AC Sleeper" | "Non-AC Seater";

export type Bus = {
  id: string;
  operator: string;
  kind: BusKind;
  from: string;
  to: string;
  departs: string; // HH:MM, local time
  durationMinutes: number;
  fare: number; // per seat, in rupees
  rating: number;
  amenities: string[];
};

export type StopPoint = { name: string; offset: number }; // minutes from departure (boarding) or arrival (dropping)

export const BUSES: Bus[] = [
  { id: "b1", operator: "Sun Route Travels", kind: "AC Sleeper", from: "Hyderabad", to: "Bengaluru", departs: "21:30", durationMinutes: 480, fare: 1199, rating: 4.4, amenities: ["Blanket", "Charging point", "Water bottle"] },
  { id: "b2", operator: "Blue Ridge Express", kind: "AC Seater", from: "Hyderabad", to: "Bengaluru", departs: "07:00", durationMinutes: 450, fare: 849, rating: 4.1, amenities: ["Charging point", "Water bottle"] },
  { id: "b3", operator: "Coastal Lines", kind: "Non-AC Seater", from: "Hyderabad", to: "Bengaluru", departs: "22:15", durationMinutes: 510, fare: 599, rating: 3.9, amenities: ["Charging point"] },
  { id: "b4", operator: "Southern Star Coaches", kind: "AC Sleeper", from: "Bengaluru", to: "Chennai", departs: "22:00", durationMinutes: 360, fare: 999, rating: 4.3, amenities: ["Blanket", "Charging point"] },
  { id: "b5", operator: "Sun Route Travels", kind: "AC Seater", from: "Bengaluru", to: "Chennai", departs: "06:30", durationMinutes: 330, fare: 699, rating: 4.0, amenities: ["Water bottle"] },
  { id: "b6", operator: "Metro Glide Tours", kind: "AC Sleeper", from: "Mumbai", to: "Pune", departs: "23:00", durationMinutes: 210, fare: 749, rating: 4.5, amenities: ["Blanket", "Reading light", "Charging point"] },
  { id: "b7", operator: "Coastal Lines", kind: "AC Seater", from: "Mumbai", to: "Pune", departs: "08:00", durationMinutes: 180, fare: 499, rating: 4.2, amenities: ["Water bottle", "Charging point"] },
  { id: "b8", operator: "Blue Ridge Express", kind: "Non-AC Seater", from: "Mumbai", to: "Pune", departs: "17:30", durationMinutes: 200, fare: 349, rating: 3.8, amenities: [] },
  { id: "b9", operator: "Metro Glide Tours", kind: "AC Sleeper", from: "Mumbai", to: "Goa", departs: "20:00", durationMinutes: 660, fare: 1399, rating: 4.6, amenities: ["Blanket", "Reading light", "Charging point", "Water bottle"] },
  { id: "b10", operator: "Southern Star Coaches", kind: "AC Seater", from: "Mumbai", to: "Goa", departs: "09:15", durationMinutes: 600, fare: 1049, rating: 4.0, amenities: ["Charging point"] },
  { id: "b11", operator: "Sun Route Travels", kind: "AC Seater", from: "Delhi", to: "Jaipur", departs: "06:00", durationMinutes: 330, fare: 599, rating: 4.1, amenities: ["Water bottle", "Charging point"] },
  { id: "b12", operator: "Blue Ridge Express", kind: "AC Sleeper", from: "Delhi", to: "Jaipur", departs: "22:30", durationMinutes: 330, fare: 1099, rating: 4.3, amenities: ["Blanket", "Charging point"] },
  { id: "b13", operator: "Southern Star Coaches", kind: "AC Seater", from: "Hyderabad", to: "Chennai", departs: "20:30", durationMinutes: 660, fare: 949, rating: 4.2, amenities: ["Blanket", "Water bottle"] },
  { id: "b14", operator: "Coastal Lines", kind: "Non-AC Seater", from: "Hyderabad", to: "Chennai", departs: "13:00", durationMinutes: 690, fare: 549, rating: 3.7, amenities: [] },
];

// Stops in each city. Boarding offsets are minutes before departure; dropping offsets are minutes after arrival.
export const BOARDING_POINTS: Record<string, StopPoint[]> = {
  Hyderabad: [
    { name: "MGBS Bus Stand", offset: -20 },
    { name: "Ameerpet Metro Stop", offset: -45 },
  ],
  Bengaluru: [
    { name: "Majestic Bus Stand", offset: -20 },
    { name: "Silk Board Junction", offset: -50 },
  ],
  Chennai: [
    { name: "CMBT Terminus", offset: -20 },
    { name: "Koyambedu Stop", offset: -35 },
  ],
  Mumbai: [
    { name: "Dadar Stand", offset: -25 },
    { name: "Borivali Pickup", offset: -60 },
  ],
  Pune: [
    { name: "Swargate Stand", offset: -20 },
    { name: "Hinjewadi Phase 1", offset: -45 },
  ],
  Goa: [
    { name: "Panjim Kadamba Stand", offset: -20 },
    { name: "Margao Bus Stop", offset: -70 },
  ],
  Delhi: [
    { name: "Kashmere Gate ISBT", offset: -30 },
    { name: "Dhaula Kuan Stop", offset: -50 },
  ],
  Jaipur: [
    { name: "Sindhi Camp Bus Stand", offset: -20 },
    { name: "Ajmer Road Stop", offset: -40 },
  ],
};

export const DROPPING_POINTS: Record<string, StopPoint[]> = {
  Hyderabad: [
    { name: "MGBS Bus Stand", offset: 0 },
    { name: "Ameerpet Metro Stop", offset: 30 },
  ],
  Bengaluru: [
    { name: "Majestic Bus Stand", offset: 0 },
    { name: "Silk Board Stop", offset: 40 },
  ],
  Chennai: [
    { name: "CMBT Terminus", offset: 0 },
    { name: "Guindy Stop", offset: 30 },
  ],
  Mumbai: [
    { name: "Dadar Stand", offset: 0 },
    { name: "Borivali Stop", offset: 50 },
  ],
  Pune: [
    { name: "Swargate Stand", offset: 0 },
    { name: "Shivajinagar Stop", offset: 25 },
  ],
  Goa: [
    { name: "Panjim Kadamba Stand", offset: 0 },
    { name: "Margao Bus Stop", offset: 60 },
  ],
  Delhi: [
    { name: "Kashmere Gate ISBT", offset: 0 },
    { name: "Dhaula Kuan Stop", offset: 35 },
  ],
  Jaipur: [
    { name: "Sindhi Camp Bus Stand", offset: 0 },
    { name: "Ajmer Road Stop", offset: 30 },
  ],
};

/* ---------- Helpers (safe for server and client) ---------- */

/** Adds minutes to an HH:MM time and returns HH:MM, wrapping past midnight. */
export function addMinutes(hhmm: string, minutes: number): string {
  const [h, m] = hhmm.split(":").map(Number);
  const total = (((h * 60 + m + minutes) % 1440) + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export function arrivalTime(bus: Bus): string {
  return addMinutes(bus.departs, bus.durationMinutes);
}

/** Arrival is "+1" when the bus lands on the next calendar day. */
export function arrivesNextDay(bus: Bus): boolean {
  const [h, m] = bus.departs.split(":").map(Number);
  return h * 60 + m + bus.durationMinutes >= 1440;
}

export function durationLabel(minutes: number): string {
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;
}

export function boardingPoints(bus: Bus) {
  return (BOARDING_POINTS[bus.from] ?? []).map((p, i) => ({
    id: `${bus.from}-${i}`,
    name: p.name,
    time: addMinutes(bus.departs, p.offset),
  }));
}

export function droppingPoints(bus: Bus) {
  return (DROPPING_POINTS[bus.to] ?? []).map((p, i) => ({
    id: `${bus.to}-${i}`,
    name: p.name,
    time: addMinutes(arrivalTime(bus), p.offset),
  }));
}

export function tripWindowOf(departs: string): "Morning" | "Afternoon" | "Evening" | "Night" {
  const hour = Number(departs.split(":")[0]);
  if (hour < 12) return "Morning";
  if (hour < 17) return "Afternoon";
  if (hour < 21) return "Evening";
  return "Night";
}

export function routeKey(from: string, to: string): string {
  return `${from}|${to}`;
}

export function allCities(): string[] {
  return Array.from(new Set(BUSES.flatMap((b) => [b.from, b.to]))).sort();
}

export function popularRoutes(): { from: string; to: string; count: number }[] {
  const map = new Map<string, { from: string; to: string; count: number }>();
  for (const b of BUSES) {
    const key = routeKey(b.from, b.to);
    const entry = map.get(key) ?? { from: b.from, to: b.to, count: 0 };
    entry.count += 1;
    map.set(key, entry);
  }
  return Array.from(map.values());
}

export function operators(): { name: string; count: number }[] {
  const map = new Map<string, number>();
  for (const b of BUSES) map.set(b.operator, (map.get(b.operator) ?? 0) + 1);
  return Array.from(map, ([name, count]) => ({ name, count }));
}

export function getBus(id: string): Bus | undefined {
  return BUSES.find((b) => b.id === id);
}

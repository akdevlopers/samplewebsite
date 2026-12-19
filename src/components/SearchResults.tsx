"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import DateStrip from "@/components/DateStrip";
import BookingSteps from "@/components/BookingSteps";
import { TRIP_WINDOWS, type TripWindow } from "@/data/event";
import {
  BUSES,
  arrivalTime,
  arrivesNextDay,
  durationLabel,
  operators,
  tripWindowOf,
  type Bus,
} from "@/data/buses";
import {
  KEYS,
  formatJourneyDate,
  parseBookings,
  rupees,
  seatsLeft,
  useStoredText,
} from "@/lib/store";

type Props = { from: string; to: string; date: string; operator: string };

const isAc = (bus: Bus) => bus.kind.startsWith("AC");

export default function SearchResults({ from, to, date, operator }: Props) {
  const router = useRouter();
  const bookings = parseBookings(useStoredText(KEYS.bookings));
  const [kind, setKind] = useState<"all" | "ac" | "nonac">("all");
  const [timeWindow, setTimeWindow] = useState<"all" | TripWindow>("all");
  const [sort, setSort] = useState<"departs" | "fare">("departs");

  const buses = BUSES.filter(
    (b) =>
      (!from || b.from === from) &&
      (!to || b.to === to) &&
      (!operator || b.operator === operator) &&
      (kind === "all" || (kind === "ac" ? isAc(b) : !isAc(b))) &&
      (timeWindow === "all" || tripWindowOf(b.departs) === timeWindow)
  ).sort((a, b) => (sort === "fare" ? a.fare - b.fare : a.departs.localeCompare(b.departs)));

  const updateQuery = (changes: Partial<Record<"from" | "to" | "date" | "operator", string>>) => {
    const next = { from, to, date, operator, ...changes };
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(next)) {
      if (value) params.set(key, value);
    }
    router.push(`/search?${params.toString()}`);
  };

  const title = `${from || "Any city"} to ${to || "any city"}`;

  return (
    <main className="section">
      <div className="container">
        <BookingSteps current="search" backHref="/" backLabel="Home" />
        <div className="session-head">
          <p className="eyebrow">Bus search</p>
          <h1>{title}</h1>
          <p className="muted">
            {date ? formatJourneyDate(date) : "Pick a journey date to see seats and book."}
          </p>
        </div>

        <DateStrip value={date} onChange={(d) => updateQuery({ date: d })} />

        <div className="results-layout">
          <aside className="card filters" aria-label="Filters">
            <h2 className="card-title">Filter</h2>

            <fieldset className="filter-group">
              <legend>Bus type</legend>
              {(
                [
                  ["all", "All buses"],
                  ["ac", "AC"],
                  ["nonac", "Non-AC"],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="radio-row">
                  <input
                    type="radio"
                    name="kind"
                    value={value}
                    checked={kind === value}
                    onChange={() => setKind(value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>

            <fieldset className="filter-group">
              <legend>Departure time</legend>
              <label className="radio-row">
                <input
                  type="radio"
                  name="window"
                  checked={timeWindow === "all"}
                  onChange={() => setTimeWindow("all")}
                />
                <span>Any time</span>
              </label>
              {TRIP_WINDOWS.map((w) => (
                <label key={w} className="radio-row">
                  <input
                    type="radio"
                    name="window"
                    checked={timeWindow === w}
                    onChange={() => setTimeWindow(w)}
                  />
                  <span>{w}</span>
                </label>
              ))}
            </fieldset>

            <label className="field">
              <span>Operator</span>
              <select value={operator} onChange={(e) => updateQuery({ operator: e.target.value })}>
                <option value="">All operators</option>
                {operators().map((op) => (
                  <option key={op.name} value={op.name}>{op.name}</option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as "departs" | "fare")}>
                <option value="departs">Earliest departure</option>
                <option value="fare">Lowest fare</option>
              </select>
            </label>
          </aside>

          <div>
            <p className="search-count" aria-live="polite">
              <strong>{buses.length}</strong> buses found
            </p>

            {buses.length === 0 ? (
              <p className="muted">No buses match these filters. Try another date, route or operator.</p>
            ) : (
              <ul className="bus-list">
                {buses.map((bus) => {
                  const left = date ? seatsLeft(bus.id, date, bookings) : null;
                  return (
                    <li key={bus.id} className="bus-card">
                      <div className="bus-main">
                        <div className="bus-head">
                          <strong>{bus.operator}</strong>
                          <span className={`badge ${isAc(bus) ? "badge-red" : "badge-grey"}`}>{bus.kind}</span>
                          <span className="rating">&#9733; {bus.rating.toFixed(1)}</span>
                        </div>

                        <div className="bus-times">
                          <div>
                            <strong>{bus.departs}</strong>
                            <span>{bus.from}</span>
                          </div>
                          <div className="bus-duration">
                            <span>{durationLabel(bus.durationMinutes)}</span>
                            <i aria-hidden="true" />
                          </div>
                          <div>
                            <strong>
                              {arrivalTime(bus)}
                              {arrivesNextDay(bus) ? <sup>+1</sup> : null}
                            </strong>
                            <span>{bus.to}</span>
                          </div>
                        </div>

                        {bus.amenities.length > 0 ? (
                          <div className="chips">
                            {bus.amenities.map((a) => (
                              <span key={a} className="chip">{a}</span>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className="bus-buy">
                        {left !== null ? (
                          <p className="seats-left"><strong>{left}</strong> seats left</p>
                        ) : null}
                        <p className="muted">from <strong className="ink">{rupees(bus.fare)}</strong></p>
                        {!date ? (
                          <span className="muted small">Pick a date to book</span>
                        ) : left && left > 0 ? (
                          <Link className="btn btn-red btn-sm" href={`/buses/${bus.id}?date=${date}`}>
                            Select seats
                          </Link>
                        ) : (
                          <span className="badge badge-grey">Sold out</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

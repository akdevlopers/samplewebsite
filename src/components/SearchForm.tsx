"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { allCities } from "@/data/buses";
import { toYmd, useNow } from "@/lib/store";

const CITIES = allCities();

const SERVICES: { key: string; label: string; live: boolean; href?: string; icon: ReactNode }[] = [
  {
    key: "buses",
    label: "Coaches & Buses",
    live: true,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="13" rx="3" />
        <path d="M3 11h18M7 17v3M17 17v3" />
      </svg>
    ),
  },
  {
    key: "trains",
    label: "Trains",
    live: false,
    href: "/trains",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="3" width="14" height="14" rx="3" />
        <path d="M5 11h14M9 19l-2 2M15 19l2 2" />
      </svg>
    ),
  },
  {
    key: "flights",
    label: "Flights",
    live: false,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 13l18-7-7 18-2-7-9-4z" />
      </svg>
    ),
  },
  {
    key: "hotels",
    label: "Hotels",
    live: false,
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" />
      </svg>
    ),
  },
];

export default function SearchForm() {
  const router = useRouter();
  const now = useNow();
  const today = now === null ? "" : toYmd(new Date(now));
  const tomorrowDate = now === null ? null : new Date(now);
  if (tomorrowDate) tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = tomorrowDate ? toYmd(tomorrowDate) : "";

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const activeDate = date || today;

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!from || !to) {
      setError("Choose your departure and destination cities.");
      return;
    }
    if (from === to) {
      setError("Departure and destination must be different cities.");
      return;
    }
    if (!activeDate) {
      setError("Select a travel date.");
      return;
    }
    setError("");
    router.push(`/search?${new URLSearchParams({ from, to, date: activeDate }).toString()}`);
  };

  return (
    <form className="search-dock" onSubmit={submit} noValidate aria-label="Search buses">
      <div className="service-row">
        <div className="service-tabs" role="tablist" aria-label="Travel mode">
          {SERVICES.map((s) => {
            const content = (
              <>
                <span className="service-icon">{s.icon}</span>
                <span>{s.label}</span>
                {s.live ? null : <small>Soon</small>}
              </>
            );
            if (s.href) {
              return (
                <Link key={s.key} href={s.href} className="service-tab">
                  {content}
                </Link>
              );
            }
            return (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={s.live}
                aria-disabled={!s.live}
                className={`service-tab ${s.live ? "is-active" : ""}`}
                onClick={() => {
                  if (!s.live) setError(`${s.label} booking is coming soon. Coach bookings are live now.`);
                }}
              >
                {content}
              </button>
            );
          })}
        </div>
        <div className="service-hint">
          <span className="live-dot" aria-hidden="true" />
          <span>14 daily departures · Live seat inventory</span>
        </div>
      </div>

      <div className="search-grid">
        <label className="dock-field">
          <span className="dock-label">From</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            <option value="">Origin city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <button type="button" className="dock-swap" onClick={swap} aria-label="Swap origin and destination">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4" />
          </svg>
        </button>

        <label className="dock-field">
          <span className="dock-label">To</span>
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="">Destination city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className="dock-field dock-date">
          <span className="dock-label">Journey date</span>
          <input
            type="date"
            value={activeDate}
            min={today}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <div className="dock-quick" role="group" aria-label="Quick dates">
          <button
            type="button"
            className={`quick-pill ${today && activeDate === today ? "is-active" : ""}`}
            disabled={!today}
            onClick={() => setDate(today)}
          >
            Today
          </button>
          <button
            type="button"
            className={`quick-pill ${tomorrow && activeDate === tomorrow ? "is-active" : ""}`}
            disabled={!tomorrow}
            onClick={() => setDate(tomorrow)}
          >
            Tomorrow
          </button>
        </div>

        <button type="submit" className="dock-submit">
          <span>Search</span>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </button>
      </div>

      {error ? <p className="dock-error" role="alert">{error}</p> : null}
    </form>
  );
}

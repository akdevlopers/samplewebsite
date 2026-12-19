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
    label: "Buses",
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

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!from || !to) {
      setError("Choose where you are leaving from and going to.");
      return;
    }
    if (from === to) {
      setError("Leaving from and going to must be different.");
      return;
    }
    if (!date) {
      setError("Choose a journey date.");
      return;
    }
    setError("");
    router.push(`/search?${new URLSearchParams({ from, to, date }).toString()}`);
  };

  return (
    <form className="search-panel" onSubmit={submit} noValidate aria-label="Search buses">
      <div className="service-row">
        <div className="service-tabs" role="tablist" aria-label="Services">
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
                title={s.live ? undefined : "Coming soon"}
                className={`service-tab ${s.live ? "is-active" : ""}`}
                onClick={() => {
                  if (!s.live) setError(`${s.label} booking is coming soon. Buses are live.`);
                }}
              >
                {content}
              </button>
            );
          })}
        </div>
        <p className="service-tagline">Pick your seat and get an instant e-ticket</p>
      </div>

      <div className="search-bar">
        <label className="bar-field">
          <span className="bar-label">Leaving from</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            <option value="">Select city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <button type="button" className="swap-round" onClick={swap} aria-label="Swap cities">
          &#8644;
        </button>

        <label className="bar-field">
          <span className="bar-label">Going to</span>
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            <option value="">Select city</option>
            {CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className="bar-field bar-date">
          <span className="bar-label">Departure</span>
          <input
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <div className="bar-quick" role="group" aria-label="Quick dates">
          <button
            type="button"
            className={`quick-btn ${today && date === today ? "is-active" : ""}`}
            disabled={!today}
            onClick={() => setDate(today)}
          >
            Today
          </button>
          <button
            type="button"
            className={`quick-btn ${tomorrow && date === tomorrow ? "is-active" : ""}`}
            disabled={!tomorrow}
            onClick={() => setDate(tomorrow)}
          >
            Tomorrow
          </button>
        </div>

        <button type="submit" className="bar-search">
          Search <span aria-hidden="true">&rsaquo;</span>
        </button>
      </div>

      <p className="form-error" role="alert">{error}</p>
    </form>
  );
}

"use client";

import { useState } from "react";
import { OFFERS } from "@/data/event";

export default function Offers() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard API may be blocked in non-HTTPS contexts; still show confirmation.
    }
    setCopied(code);
    window.setTimeout(() => {
      setCopied((current) => (current === code ? null : current));
    }, 1800);
  };

  const featured = OFFERS.filter((o) => o.code !== null);
  const perks = OFFERS.filter((o) => o.code === null);

  return (
    <section className="section section-muted" id="offers">
      <div className="container">
        <div className="section-row-head">
          <div>
            <p className="eyebrow">Fare privileges</p>
            <h2>Transparent savings at checkout</h2>
          </div>
          <p className="head-note">Click any promo code to copy it and apply directly on your booking summary.</p>
        </div>

        <div className="voucher-grid">
          {featured.map((offer, i) => (
            <article
              key={offer.title}
              className={`voucher-card ${i === 0 ? "is-dark" : "is-light"}`}
            >
              <div className="voucher-body">
                <span className="voucher-tag">{offer.title}</span>
                <h3>{offer.code === "FIRST150" ? "Save ₹150" : "Save 10%"}</h3>
                <p>{offer.text}</p>
              </div>

              <div className="voucher-foot">
                <span className="voucher-notch voucher-notch-l" aria-hidden="true" />
                <span className="voucher-notch voucher-notch-r" aria-hidden="true" />
                <span className="voucher-label">Promo code</span>
                <button
                  type="button"
                  className="voucher-btn"
                  onClick={() => copyCode(offer.code!)}
                  aria-label={`Copy coupon code ${offer.code}`}
                >
                  <span className="mono">{copied === offer.code ? "COPIED" : offer.code}</span>
                  {copied === offer.code ? (
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5 10 17 19 7.5" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                    </svg>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="perk-strip">
          {perks.map((perk) => (
            <div key={perk.title} className="perk-item">
              <span className="perk-dot" aria-hidden="true" />
              <div>
                <strong>{perk.title}</strong>
                <p>{perk.text}</p>
              </div>
            </div>
          ))}
          <div className="perk-badge-col">
            <span className="status-pill">Mobile app · Launching soon</span>
          </div>
        </div>
      </div>
    </section>
  );
}

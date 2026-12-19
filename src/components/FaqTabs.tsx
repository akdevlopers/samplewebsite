"use client";

import { useState } from "react";
import { FAQS, HOLD_MINUTES, INSURANCE_PER_SEAT, SITE } from "@/data/event";

const CATEGORIES = ["All", "General", "Tickets", "Payment", "Cancellation"] as const;
type TabCategory = (typeof CATEGORIES)[number];

const GUARANTEES = [
  { label: "Checkout seat hold", value: `${HOLD_MINUTES} min` },
  { label: "12h+ cancel refund", value: "80%" },
  { label: "Optional insurance", value: `₹${INSURANCE_PER_SEAT}` },
  { label: "E-ticket delivery", value: "Instant" },
];

export default function FaqTabs() {
  const [activeTab, setActiveTab] = useState<TabCategory>("General");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = activeTab === "All" ? FAQS : FAQS.filter((item) => item.category === activeTab);

  const handleTabChange = (cat: TabCategory) => {
    setActiveTab(cat);
    setOpenIndex(0);
  };

  return (
    <section className="section section-muted" id="faq">
      <div className="container">
        <div className="faq-layout">
          <div className="faq-intro">
            <p className="eyebrow">Support guide</p>
            <h2>Questions, answered clearly</h2>
            <p className="muted">
              Everything you need to know about selecting seats, applying promo codes, and managing cancellations.
            </p>
            <div className="faq-support-card">
              <strong>Need direct help?</strong>
              <p className="muted small">Reach our sample support desk anytime.</p>
              <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
            </div>
          </div>

          <div className="faq-main">
            <div className="faq-tabs" role="tablist" aria-label="FAQ categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === cat}
                  className={`faq-tab ${activeTab === cat ? "is-active" : ""}`}
                  onClick={() => handleTabChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="faq-card">
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={`${item.category}-${item.q}`} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <span className={`faq-plus ${isOpen ? "is-open" : ""}`} aria-hidden="true" />
                    </button>
                    <div className={`faq-collapse ${isOpen ? "is-open" : ""}`}>
                      <div className="faq-answer">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="stats-banner" aria-label="Booking guarantees">
          <div className="stats-grid">
            {GUARANTEES.map((stat) => (
              <div key={stat.label} className="stat-item">
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

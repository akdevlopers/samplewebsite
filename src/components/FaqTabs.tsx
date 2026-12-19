"use client";

import { useState } from "react";

type FaqItem = { q: string; a: string };
type FaqCategory = { id: string; label: string; items: FaqItem[] };

const FAQ_DATA: FaqCategory[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        q: "How do I book bus tickets online on RouteRide?",
        a: 'Booking bus tickets online on RouteRide takes less than a minute. Enter your "Leaving from" city, "Going to" city, and travel date in the search box. Pick your preferred bus, choose your seat, enter passenger details, and complete the payment. Your e-ticket is sent instantly via email and SMS.',
      },
      {
        q: "Do I need to create a RouteRide account to book bus tickets?",
        a: "No, you can book as a guest using your email and phone number. You can track or download your ticket anytime using your Booking ID.",
      },
      {
        q: "How do I sign up on RouteRide?",
        a: "Click on Sign In in the top menu and register with your email or phone number to save passenger details and access faster checkout.",
      },
      {
        q: "What are the benefits of booking bus tickets online in advance?",
        a: "Booking early gives you the best seat selection, access to early-bird discounts, and guaranteed availability during weekends and holidays.",
      },
      {
        q: "Can I track my bus in real time after booking?",
        a: "Yes, use the Track Ticket page with your Booking ID and email to check live status and boarding point details.",
      },
    ],
  },
  {
    id: "ticket",
    label: "Ticket-related",
    items: [
      {
        q: "Where can I download my e-ticket?",
        a: "Go to the Track Ticket page, enter your Booking ID and email, and download or print your ticket anytime.",
      },
      {
        q: "Can I change my boarding point after booking?",
        a: "Boarding point changes depend on the bus operator. Contact support at least 4 hours before departure.",
      },
    ],
  },
  {
    id: "payment",
    label: "Payment",
    items: [
      {
        q: "What payment methods are accepted?",
        a: "We accept UPI, credit/debit cards, net banking, and popular digital wallets.",
      },
    ],
  },
  {
    id: "cancellation",
    label: "Cancellation & Refund",
    items: [
      {
        q: "How do I cancel my ticket and get a refund?",
        a: "Open your booking under Track Ticket and click Cancel. Refunds are processed to your original payment method within 5–7 business days.",
      },
    ],
  },
  {
    id: "insurance",
    label: "Insurance",
    items: [
      {
        q: "Is travel insurance included with my booking?",
        a: "Optional travel insurance can be added during checkout to cover delays, baggage loss, and emergencies.",
      },
    ],
  },
];

const STATS = [
  { label: "Bus routes across India", value: "3,500+" },
  { label: "Bus partners", value: "400+" },
  { label: "Trusted travellers", value: "10M+" },
  { label: "Buses with discounts", value: "1,200+" },
];

export default function FaqTabs() {
  const [activeTab, setActiveTab] = useState("general");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const currentCategory = FAQ_DATA.find((c) => c.id === activeTab) || FAQ_DATA[0];

  const handleTabChange = (id: string) => {
    setActiveTab(id);
    setOpenIndex(0);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <h2 className="faq-heading">Online Bus Booking FAQ&apos;s</h2>

        {/* Category Pills */}
        <div className="faq-tabs" role="tablist">
          {FAQ_DATA.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeTab === cat.id}
              className={`faq-tab ${activeTab === cat.id ? "is-active" : ""}`}
              onClick={() => handleTabChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion Box */}
        <div className="faq-card">
          {currentCategory.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <span className={`faq-chevron ${isOpen ? "is-open" : ""}`} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stats Banner */}
        <div className="stats-banner">
          <div className="stats-decor stats-decor-tl" aria-hidden="true" />
          <div className="stats-decor stats-decor-br" aria-hidden="true" />

          <div className="stats-grid">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-item">
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
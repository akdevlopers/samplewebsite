"use client";

import { useEffect } from "react";

// Elements that fade up as they scroll into view.
const SELECTOR = [
  ".section-head",
  ".offers-head",
  ".route-card",
  ".offer-tile",
  ".app-banner",
  ".feature",
  ".stats-strip",
  ".operator-card",
  ".track-band",
  ".faq-heading",
  ".stats-grid > *",
  ".bus-card",
  ".footer-grid > div",
].join(",");

/**
 * Adds scroll-in animations. Elements are only hidden by this script, and only
 * while they are below the screen, so nothing stays invisible if it fails to run.
 * Uses data attributes (not classes) so React re-renders do not undo it.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          el.dataset.reveal = "in";
          // Drop the attribute's styles afterwards so hover transitions go back to normal.
          const delay = Number(el.dataset.revealDelay ?? 0);
          const timer = window.setTimeout(() => {
            el.dataset.reveal = "done";
            timers.delete(timer);
          }, 800 + delay);
          timers.add(timer);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.reveal) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
          el.dataset.reveal = "done"; // already on screen: leave it alone
          return;
        }
        const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        const delay = Math.min(Math.max(index, 0), 5) * 70;
        el.dataset.revealDelay = String(delay);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.dataset.reveal = "out";
        io.observe(el);
      });
    };

    let frame = 0;
    const queueScan = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    };

    scan();
    const mo = new MutationObserver(queueScan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return null;
}

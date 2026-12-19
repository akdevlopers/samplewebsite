"use client";

import { useEffect, useRef } from "react";

// Elements that animate in as they scroll into view.
const REVEAL = [
  ".section-row-head",
  ".corridor-card",
  ".voucher-card",
  ".perk-strip",
  ".bento-card",
  ".metrics-strip",
  ".partner-card",
  ".track-shell",
  ".faq-layout",
  ".stats-banner",
  ".footer-grid > div",
].join(",");

// Numbers that count up from zero the first time they are seen.
const COUNT = ".metrics-strip dd, .stat-value";

/**
 * Site-wide motion: scroll-in reveals, count-up numbers, the scroll progress line
 * and the compact navbar. Elements are only hidden by this script, and only while
 * they are below the screen, so nothing stays invisible if it fails to run.
 * Uses data attributes (not classes) so React re-renders do not undo it.
 */
export default function ScrollReveal() {
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const waiting = new Set<HTMLElement>();
    const timers = new Set<number>();
    const counters = new Set<number>();
    const originals = new Map<HTMLElement, string>();
    let frame = 0;

    const reveal = (el: HTMLElement) => {
      waiting.delete(el);
      el.dataset.reveal = "in";
      // Drop the animation styles afterwards so hover transitions go back to normal.
      const delay = Number(el.dataset.revealDelay ?? 0);
      const timer = window.setTimeout(() => {
        el.dataset.reveal = "done";
        timers.delete(timer);
      }, 900 + delay);
      timers.add(timer);
    };

    const countUp = (el: HTMLElement) => {
      const original = el.textContent ?? "";
      const match = original.trim().match(/^([\d,]+)(.*)$/);
      if (!match) return;
      const target = Number(match[1].replace(/,/g, ""));
      if (!Number.isFinite(target) || target <= 0) return;
      const suffix = match[2];
      const grouped = match[1].includes(",");
      originals.set(el, original);
      // Write to the text node itself so the page-change watcher below is not triggered.
      const write = (text: string) => {
        if (el.firstChild && el.firstChild.nodeType === Node.TEXT_NODE && el.childNodes.length === 1) {
          el.firstChild.nodeValue = text;
        } else {
          el.textContent = text;
        }
      };
      const start = performance.now();
      const duration = 1300;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const value = Math.round(target * eased);
        write(t < 1 ? (grouped ? value.toLocaleString("en-US") : String(value)) + suffix : original);
        if (t < 1) counters.add(requestAnimationFrame(step));
        else originals.delete(el);
      };
      counters.add(requestAnimationFrame(step));
    };

    const check = () => {
      const scrollY = window.scrollY;
      const line = window.innerHeight * 0.94;

      // Compact navbar and progress line.
      if (scrollY > 12) root.dataset.scrolled = "true";
      else delete root.dataset.scrolled;
      if (bar.current) {
        const max = root.scrollHeight - window.innerHeight;
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
      }

      if (reduced) return;

      // Pick up new elements (pages render more content after loading).
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.dataset.reveal) return;
        if (el.getBoundingClientRect().top < line) {
          el.dataset.reveal = "done"; // already on screen: leave it alone
          return;
        }
        const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        const delay = Math.min(Math.max(index, 0), 5) * 80;
        el.dataset.revealDelay = String(delay);
        el.style.setProperty("--reveal-delay", `${delay}ms`);
        el.dataset.reveal = "out";
        waiting.add(el);
      });

      // Reveal everything that is now on screen, or that was scrolled past in a jump.
      waiting.forEach((el) => {
        if (!el.isConnected) waiting.delete(el);
        else if (el.getBoundingClientRect().top < line) reveal(el);
      });

      document.querySelectorAll<HTMLElement>(COUNT).forEach((el) => {
        if (el.dataset.counted) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < line && rect.bottom > 0) {
          el.dataset.counted = "true";
          countUp(el);
        }
      });
    };

    // Schedule one check per frame. A pending check is never cancelled by a newer
    // scroll event, so it always runs even when the browser is busy.
    let queued = false;
    const queueCheck = () => {
      if (queued) return;
      queued = true;
      frame = requestAnimationFrame(() => {
        queued = false;
        check();
      });
    };

    check();
    const mo = new MutationObserver(queueCheck);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", queueCheck, { passive: true });
    window.addEventListener("resize", queueCheck);

    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", queueCheck);
      window.removeEventListener("resize", queueCheck);
      cancelAnimationFrame(frame);
      counters.forEach((c) => cancelAnimationFrame(c));
      timers.forEach((t) => window.clearTimeout(t));
      // Put back any number that was stopped part-way through counting.
      originals.forEach((text, el) => {
        el.textContent = text;
        delete el.dataset.counted;
      });
      // Never leave anything hidden once this stops watching. Removing the mark
      // lets a later run (React runs effects twice in development) animate it again.
      document.querySelectorAll<HTMLElement>('[data-reveal="out"], [data-reveal="in"]').forEach((el) => {
        el.removeAttribute("data-reveal");
      });
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={bar} />
    </div>
  );
}

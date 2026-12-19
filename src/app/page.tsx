import Link from "next/link";
import FaqTabs from "@/components/FaqTabs";
import Offers from "@/components/Offers";
import Operators from "@/components/Operators";
import PopularRoutes from "@/components/PopularRoutes";
import SearchForm from "@/components/SearchForm";
import WhyChoose from "@/components/WhyChoose";
import { SITE } from "@/data/event";

export default function Home() {
  return (
    <main>
      <section className="hero-banner hero-banner-bus" id="home">
        <div className="container">
          <div className="hero-banner-copy">
            <p className="hero-pill">{SITE.name} · Bus tickets {SITE.year}</p>
            <h1>
              Book your bus seat
              <br />
              <span className="red-light">in a few taps.</span>
            </h1>
            <p className="hero-lead">{SITE.tagline}</p>
            <div className="hero-actions">
              <a className="btn btn-white" href="#search">Search buses</a>
              <Link className="btn btn-ghost" href="/tickets">Track ticket</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="search-wrap" id="search">
        <div className="container">
          <SearchForm />
        </div>
      </section>

      <PopularRoutes />
      <Offers />
      <WhyChoose />
      <Operators />

      <section className="section section-soft" id="track">
        <div className="container track-band">
          <div>
            <p className="eyebrow">Track ticket</p>
            <h2>Already booked?</h2>
            <p className="muted">Find any booking with its booking ID and the email you used.</p>
          </div>
          <Link className="btn btn-red" href="/tickets">Track ticket</Link>
        </div>
      </section>

      <FaqTabs />
    </main>
  );
}

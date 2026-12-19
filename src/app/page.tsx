import Link from "next/link";
import FaqTabs from "@/components/FaqTabs";
import HeroArt from "@/components/HeroArt";
import InlineTrack from "@/components/InlineTrack";
import Offers from "@/components/Offers";
import Operators from "@/components/Operators";
import PopularRoutes from "@/components/PopularRoutes";
import RouteMarquee from "@/components/RouteMarquee";
import SearchForm from "@/components/SearchForm";
import WhyChoose from "@/components/WhyChoose";
import { SITE } from "@/data/event";

export default function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <HeroArt />
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true" />
              {SITE.name} · Modern Intercity Coach Platform
            </p>
            <h1>
              Intercity travel, <span>redefined.</span>
            </h1>
            <p className="hero-lead">
              Compare vetted AC sleeper &amp; seater coaches, choose your exact seat on a live 2+2 map, and travel with an instant e-ticket.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary btn-lg" href="#search">
                Search departures
              </a>
              <Link className="btn btn-glass btn-lg" href="#routes">
                Explore routes
              </Link>
            </div>
            <div className="hero-trust">
              <div>
                <strong>4.2+</strong>
                <span>Avg operator rating</span>
              </div>
              <span className="trust-sep" aria-hidden="true" />
              <div>
                <strong>10 min</strong>
                <span>Exclusive seat hold</span>
              </div>
              <span className="trust-sep" aria-hidden="true" />
              <div>
                <strong>80%</strong>
                <span>Early cancel refund</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="search-dock-wrap" id="search">
        <div className="container">
          <SearchForm />
        </div>
      </section>

      <RouteMarquee />

      <PopularRoutes />
      <Offers />
      <WhyChoose />
      <Operators />
      <InlineTrack />
      <FaqTabs />
    </main>
  );
}

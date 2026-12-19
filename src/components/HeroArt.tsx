/**
 * Full-bleed atmospheric hero media layer displaying the bespoke coach photograph
 * with directional gradient scrims for crisp headline readability.
 */
export default function HeroArt() {
  return (
    <div className="hero-media" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hero-coach.jpg"
        alt=""
        className="hero-media-img"
      />
      <div className="hero-media-scrim" />
      <div className="hero-media-grid" />
    </div>
  );
}
